import Router from "next/router";
import { destroyCookie, parseCookies, setCookie } from "nookies";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { permissionByYear, recoverUserInformation, signInRequest } from "../services/auth";
import {
  buildPermissionFlags,
  canEditCadastroGestao,
  canEditPrestacaoAno,
  canEditSimisabAny,
  canAccessTedplanAdmin,
  canManageUsers,
  canManageUserOfMunicipio,
  PermissionFlags,
  toNum,
} from "../utils/permissions";

type SignInData = {
  login: string;
  senha: string;
  id_sistema: string;
};

type Usuario = {
  permissao_usuario: string;
  id_usuario: BigInteger;
  login: string;
  nome: string;
  ultimo_login: string;
  id_sistema: number;
  id_permissao: number;
  id_municipio: string;
};

type AuthContextType = {
  /** Compat: true se pode editar cadastro/gestão OU revisor com ano liberado */
  isEditor: boolean;
  isAuthenticated: boolean;
  authLoading: boolean;
  anoEditorSimisab: number | null;
  permission: PermissionFlags;
  usuario: Usuario;
  canEditCadastroGestao: boolean;
  canEditPrestacao: (ano?: number | string | null) => boolean;
  canAccessTedplanAdmin: boolean;
  canManageUsers: boolean;
  canManageUserOfMunicipio: (idMunicipioAlvo: number | string | null | undefined) => boolean;
  signIn: (data: SignInData) => Promise<void>;
  signOut: () => Promise<void>;
  setMunicipioUser: (id: bigint) => void;
};

const emptyPermission: PermissionFlags = {
  adminGeral: false,
  adminTedPlan: false,
  adminSimisab: false,
  editorTedPlan: false,
  editorSimisab: false,
  isRevisor: false,
  revisorComAno: false,
  supervisorTedPlan: false,
  revisorTedPlan: false,
};

function resolvePostLoginDestination(user: Usuario): string {
  const idPerm = toNum(user.id_permissao);
  const idSistema = toNum(user.id_sistema);

  // Revisor / Editor / Admin municipal SIMISAB
  if (
    idSistema === 2 &&
    (idPerm === 2 || idPerm === 3 || idPerm === 4) &&
    user.id_municipio
  ) {
    return "/indicadores/home_indicadores";
  }

  // Supervisor: leitura — entra no dashboard administrativo se TedPlan, senão home SIMISAB
  if (idPerm === 5) {
    return idSistema === 2 && user.id_municipio
      ? "/indicadores/home_indicadores"
      : "/dashboard";
  }

  // Admin Geral / Admin TedPlan / Editor TedPlan
  if (
    idPerm === 1 ||
    (idPerm === 2 && idSistema === 1) ||
    (idPerm === 3 && idSistema === 1)
  ) {
    return "/dashboard";
  }

  return "/";
}

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }) {
  const [userPermission, setUserPermission] =
    useState<PermissionFlags>(emptyPermission);
  const [usuario, setUser] = useState(() => {
    if (typeof window !== "undefined") {
      const savedUsuario = localStorage.getItem("usuario");
      return savedUsuario !== null ? JSON.parse(savedUsuario) : null;
    }
    return null;
  });
  const [ano, setAno] = useState<number | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const isAuthenticated = !!usuario?.id_usuario;
  const permission = userPermission || emptyPermission;
  const anoEditorSimisab = ano;

  const canEditCadastroGestaoFlag = useMemo(
    () => canEditCadastroGestao(permission),
    [permission]
  );

  const isEditor = useMemo(
    () => canEditSimisabAny(permission),
    [permission]
  );

  function canEditPrestacao(anoSelecionado?: number | string | null) {
    return canEditPrestacaoAno(
      permission,
      anoSelecionado ?? anoEditorSimisab,
      anoEditorSimisab
    );
  }

  useEffect(() => {
    const { "tedplan.token": token } = parseCookies();
    const { "tedplan.id_usuario": id_usuario } = parseCookies();

    let cancelled = false;

    async function hydrate() {
      if (!usuario && token && id_usuario) {
        const response = await recoverUserInformation(id_usuario);
        if (!cancelled && response?.[0]) {
          localStorage.setItem("usuario", JSON.stringify(response[0]));
          setUser(response[0]);
          await hasPermission(response[0]);
        }
      }
    }

    async function resolveSession() {
      try {
        if (usuario?.id_usuario) {
          await hasPermission(usuario);
        } else if (token && id_usuario) {
          await hydrate();
          return;
        }
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    }

    resolveSession();

    return () => {
      cancelled = true;
    };
  }, [usuario]);

  async function hasPermission(userOverride?: Usuario | null) {
    const currentUser = userOverride ?? usuario;
    if (!currentUser?.id_usuario) {
      setUserPermission(emptyPermission);
      setAno(null);
      return emptyPermission;
    }

    let editorPorAno = null;
    try {
      editorPorAno = await permissionByYear(currentUser.id_usuario);
      if (
        editorPorAno &&
        toNum(editorPorAno.id_usuario) === toNum(currentUser.id_usuario)
      ) {
        setAno(toNum(editorPorAno.ano));
      } else {
        setAno(null);
      }
    } catch (error) {
      console.error("Erro ao buscar permissão por ano:", error);
      setAno(null);
    }

    const permissao = buildPermissionFlags(currentUser, editorPorAno);
    setUserPermission(permissao);
    return permissao;
  }

  async function signIn({ login, senha, id_sistema }: SignInData) {
    const data = await signInRequest({
      login,
      senha,
      id_sistema,
    }).catch((error) => error);

    if (!data?.token || !data?.id_usuario) {
      return data;
    }

    setCookie(undefined, "tedplan.token", data.token);
    setCookie(undefined, "tedplan.id_usuario", data.id_usuario);
    api.defaults.headers["Authorization"] = `Bearer ${data.token}`;

    const resUsuarioLogado = await api.get("getUsuario", {
      params: { id_usuario: data.id_usuario },
    });
    const usuarioLogado = await resUsuarioLogado.data;
    const user = Array.isArray(usuarioLogado) ? usuarioLogado[0] : usuarioLogado;

    if (!user || user.id_permissao == null) {
      Router.push("/");
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(user));
    setUser(user);
    await hasPermission(user);
    Router.push(resolvePostLoginDestination(user));
  }

  async function signOut() {
    destroyCookie(undefined, "tedplan.token", {});
    destroyCookie(undefined, "tedplan.id_usuario", {});
    localStorage.removeItem("usuario");
    setUser(null);
    setUserPermission(emptyPermission);
    setAno(null);
    Router.push("/");
  }

  function setMunicipioUser(id) {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, id_municipio: Number(id) };
      localStorage.setItem("usuario", JSON.stringify(updated));
      return updated;
    });
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        isAuthenticated,
        authLoading,
        permission,
        anoEditorSimisab,
        isEditor,
        canEditCadastroGestao: canEditCadastroGestaoFlag,
        canEditPrestacao,
        canAccessTedplanAdmin: canAccessTedplanAdmin(permission),
        canManageUsers: canManageUsers(permission),
        canManageUserOfMunicipio: (idMunicipioAlvo) =>
          canManageUserOfMunicipio(
            permission,
            usuario?.id_municipio,
            idMunicipioAlvo
          ),
        signIn,
        signOut,
        setMunicipioUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
