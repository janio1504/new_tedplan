/**
 * Contrato de permissões SIMISAB / TedPlan.
 *
 * Papéis (tedplan.permissoes):
 * 1 Admin Geral · 2 Admin Plataforma · 3 Editor · 4 Revisor · 5 Supervisor
 *
 * Sistemas (tedplan.sistema):
 * 1 Administrativo · 2 Simisab
 *
 * Regras de negócio:
 * - Supervisor: somente leitura em todos os cenários.
 * - Revisor: edita apenas Prestação de Serviços no ano de editor_simisab_por_ano.
 * - Editor SIMISAB (3,2): edita dados do município (cadastro/gestão/prestação).
 * - Admin Plataforma SIMISAB (2,2): edita todos os dados do município;
 *   na área admin só gerencia usuários do próprio município.
 * - Admin TedPlan (2,1) / Admin Geral (1): acesso administrativo pleno (admin geral).
 */

export type UsuarioPermissao = {
  id_usuario?: string | number | bigint;
  id_permissao?: number | string | null;
  id_sistema?: number | string | null;
  id_municipio?: string | number | null;
};

export type EditorSimisabPorAno = {
  id_usuario?: string | number;
  ano?: number | string;
  ativo?: boolean | string | number;
} | null;

export type PermissionFlags = {
  adminGeral: boolean;
  adminTedPlan: boolean;
  adminSimisab: boolean;
  editorTedPlan: boolean;
  editorSimisab: boolean;
  isRevisor: boolean;
  /** Revisor com ano ativo liberado em editor_simisab_por_ano */
  revisorComAno: boolean;
  supervisorTedPlan: boolean;
  /** @deprecated use isRevisor / revisorComAno — mantido por compat de menus */
  revisorTedPlan: boolean;
};

export function toNum(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function buildPermissionFlags(
  usuario: UsuarioPermissao | null | undefined,
  editorPorAno: EditorSimisabPorAno
): PermissionFlags {
  const idPerm = toNum(usuario?.id_permissao);
  const idSistema = toNum(usuario?.id_sistema);
  const temAnoAtivo =
    !!editorPorAno &&
    toNum(editorPorAno.id_usuario) === toNum(usuario?.id_usuario) &&
    toNum(editorPorAno.ano) != null &&
    (editorPorAno.ativo === true ||
      editorPorAno.ativo === "true" ||
      editorPorAno.ativo === 1 ||
      editorPorAno.ativo === undefined);

  const isRevisor = idPerm === 4;

  return {
    adminGeral: idPerm === 1,
    adminTedPlan: idPerm === 2 && idSistema === 1,
    adminSimisab: idPerm === 2 && idSistema === 2,
    editorTedPlan: idPerm === 3 && idSistema === 1,
    editorSimisab: idPerm === 3 && idSistema === 2,
    isRevisor,
    revisorComAno: isRevisor && temAnoAtivo,
    supervisorTedPlan: idPerm === 5,
    revisorTedPlan: isRevisor && temAnoAtivo,
  };
}

/** Cadastro, Gestão, Financeiro e demais dados municipais (exceto regra especial de Prestação). */
export function canEditCadastroGestao(flags: PermissionFlags): boolean {
  if (flags.supervisorTedPlan || flags.isRevisor) return false;
  return (
    flags.adminGeral ||
    flags.adminSimisab ||
    flags.editorSimisab ||
    flags.adminTedPlan
  );
}

/**
 * Prestação de Serviços:
 * - Admin/Editor do município (e admin geral): edita
 * - Revisor: só no ano liberado em editor_simisab_por_ano
 * - Supervisor: nunca
 */
export function canEditPrestacaoAno(
  flags: PermissionFlags,
  anoSelected: number | string | null | undefined,
  anoLiberado: number | string | null | undefined
): boolean {
  if (flags.supervisorTedPlan) return false;

  if (flags.adminGeral || flags.adminSimisab || flags.editorSimisab || flags.adminTedPlan) {
    return true;
  }

  if (flags.revisorComAno) {
    const a = toNum(anoSelected);
    const b = toNum(anoLiberado);
    return a != null && b != null && a === b;
  }

  return false;
}

/** Há algum cenário de edição SIMISAB (cadastro/gestão ou prestação no ano liberado). */
export function canEditSimisabAny(flags: PermissionFlags): boolean {
  return canEditCadastroGestao(flags) || flags.revisorComAno;
}

/** Área administrativa TedPlan (CMS). */
export function canAccessTedplanAdmin(flags: PermissionFlags): boolean {
  return flags.adminGeral || flags.adminTedPlan;
}

/**
 * Gestão de usuários:
 * - Admin Geral: qualquer
 * - Admin Plataforma (TedPlan ou SIMISAB): só do próprio município (checar no caller)
 */
export function canManageUsers(flags: PermissionFlags): boolean {
  return flags.adminGeral || flags.adminTedPlan || flags.adminSimisab;
}

export function canManageUserOfMunicipio(
  flags: PermissionFlags,
  actorMunicipio: number | string | null | undefined,
  targetMunicipio: number | string | null | undefined
): boolean {
  if (flags.adminGeral) return true;
  if (!flags.adminTedPlan && !flags.adminSimisab) return false;
  const a = toNum(actorMunicipio);
  const t = toNum(targetMunicipio);
  return a != null && t != null && a === t;
}
