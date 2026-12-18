/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import {
  FaAngleDown,
  FaBook,
  FaChartBar,
  FaClipboardList,
  FaFileAlt,
  FaHome,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";
import Router from "next/router";
import { AuthContext } from "../contexts/AuthContext";

interface IMunicipio {
  id_municipio: string;
  municipio_codigo_ibge: string;
  municipio_nome: string;
  municipio_cnpj: string;
  municipio_nome_prefeitura: string;
  municipio_cep: string;
  municipio_endereco: string;
  municipio_numero: string;
  municipio_bairro: string;
  municipio_telefone: string;
  municipio_email: string;
  municipio_nome_prefeito: string;
}

const NavBar = styled.header`
  width: 100%;
  clear: both;
  display: block;
  background: linear-gradient(120deg, #053d68 0%, #0085bd 55%, #1caecc 100%);
  box-shadow: 0 4px 18px rgba(5, 61, 104, 0.22);
  position: relative;
  z-index: 20;
`;

const NavInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 900px) {
    flex-wrap: wrap;
    padding: 12px 14px;
  }
`;

const WelcomeBlock = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: #fff;
`;

const WelcomeLabel = styled.span`
  font-size: 12px;
  font-weight: 500;
  opacity: 0.82;
  letter-spacing: 0.02em;
`;

const WelcomeName = styled.strong`
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 360px;

  @media (max-width: 900px) {
    max-width: 220px;
    font-size: 16px;
  }
`;

const NavActions = styled.div<{ $open?: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: flex-end;

  @media (max-width: 900px) {
    display: ${(props) => (props.$open ? "flex" : "none")};
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding-top: 4px;
    padding-bottom: 6px;
  }
`;

const NavButton = styled.button<{ $danger?: boolean; $active?: boolean }>`
  appearance: none;
  border: 1px solid
    ${(props) =>
      props.$active
        ? "rgba(255, 255, 255, 0.55)"
        : "rgba(255, 255, 255, 0.18)"};
  background: ${(props) =>
    props.$danger
      ? "rgba(198, 40, 40, 0.28)"
      : props.$active
        ? "rgba(255, 255, 255, 0.24)"
        : "rgba(255, 255, 255, 0.1)"};
  color: #fff;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: background 0.18s ease, transform 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: ${(props) =>
      props.$danger
        ? "rgba(198, 40, 40, 0.45)"
        : "rgba(255, 255, 255, 0.26)"};
    transform: translateY(-1px);
  }

  svg {
    font-size: 13px;
    opacity: 0.95;
  }

  @media (max-width: 900px) {
    justify-content: center;
    width: 100%;
    border-radius: 10px;
    padding: 11px 14px;
  }
`;

const MobileToggle = styled.button`
  display: none;
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  border-radius: 10px;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: inline-flex;
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: 1;
  min-width: 0;

  @media (max-width: 900px) {
    width: 100%;
  }
`;

function getMunicipioNome(municipio: string | IMunicipio[] | undefined) {
  if (!municipio) return "";
  if (Array.isArray(municipio)) return municipio[0]?.municipio_nome || "";
  return municipio;
}

export default function MenuHorizontal({
  municipio,
}: {
  municipio: string | IMunicipio[];
}) {
  const { signOut, permission, canAccessTedplanAdmin } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [rota, setRota] = useState("");

  const nomeMunicipio = getMunicipioNome(municipio);

  useEffect(() => {
    setMounted(true);
    setRota(Router.pathname);

    const handleRouteChange = (url: string) => {
      setRota(url);
      setMenuOpen(false);
    };

    Router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      Router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, []);

  const isAdmin = canAccessTedplanAdmin;

  const itens = [
    ...(isAdmin
      ? [
          {
            key: "dashboard",
            label: "Dashboard",
            icon: <FaTachometerAlt />,
            onClick: () => Router.push("/dashboard"),
            active: rota === "/dashboard",
          },
        ]
      : []),
    {
      key: "home",
      label: "Página Inicial",
      icon: <FaHome />,
      onClick: () => Router.push("/indicadores/home_indicadores"),
      active: rota === "/indicadores/home_indicadores",
    },
    {
      key: "gestao",
      label: "Gestão",
      icon: <FaClipboardList />,
      onClick: () => Router.push("/indicadores/gestao"),
      active: rota.startsWith("/indicadores/gestao"),
    },
    {
      key: "indicadores",
      label: "Indicadores",
      icon: <FaChartBar />,
      onClick: () => Router.push("/estatisticas"),
      active: rota === "/estatisticas",
    },
    {
      key: "manuais",
      label: "Manuais",
      icon: <FaBook />,
      onClick: () => Router.push("/indicadores/Manuais"),
      active: rota === "/indicadores/Manuais",
    },
    {
      key: "relatorios",
      label: "Relatórios",
      icon: <FaFileAlt />,
      onClick: () => Router.push("/indicadores/Relatorios"),
      active: rota === "/indicadores/Relatorios",
    },
  ];

  if (!mounted) {
    return (
      <NavBar>
        <NavInner>
          <WelcomeBlock>
            <WelcomeLabel>Bem-vindo ao SIMISAB</WelcomeLabel>
            <WelcomeName>
              {nomeMunicipio ? `Município de ${nomeMunicipio}` : "Carregando..."}
            </WelcomeName>
          </WelcomeBlock>
        </NavInner>
      </NavBar>
    );
  }

  return (
    <NavBar>
      <NavInner>
        <TopRow>
          <WelcomeBlock>
            <WelcomeLabel>Bem-vindo ao SIMISAB</WelcomeLabel>
            <WelcomeName>
              {nomeMunicipio
                ? `Município de ${nomeMunicipio}`
                : "Selecione o município"}
            </WelcomeName>
          </WelcomeBlock>

          <MobileToggle
            type="button"
            aria-label="Abrir menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <FaAngleDown
              style={{
                transform: menuOpen ? "rotate(180deg)" : "none",
                transition: "transform 0.2s ease",
              }}
            />
          </MobileToggle>
        </TopRow>

        <NavActions $open={menuOpen}>
          {itens.map((item) => (
            <NavButton
              key={item.key}
              type="button"
              $active={item.active}
              onClick={item.onClick}
            >
              {item.icon}
              {item.label}
            </NavButton>
          ))}
          <NavButton type="button" $danger onClick={() => signOut()}>
            <FaSignOutAlt />
            Sair
          </NavButton>
        </NavActions>
      </NavInner>
    </NavBar>
  );
}
