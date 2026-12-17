import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Router from "next/router";
import {
  FaAngleLeft,
  FaAngleRight,
  FaBuilding,
  FaChartPie,
  FaClipboardList,
  FaWater,
} from "react-icons/fa";

const NavWrap = styled.nav`
  width: 100%;
  clear: both;
  display: block;
  background: #f3f4f6;
  border-bottom: 1px solid #e2e8f0;
  padding: 14px 16px;
  box-sizing: border-box;
`;

const NavInner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 900px) {
    display: none;
  }
`;

const MobileRow = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 1180px;
    margin: 0 auto;
  }
`;

const ArrowButton = styled.button`
  appearance: none;
  border: none;
  background: #0085bd;
  color: #fff;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

const MobileSlot = styled.div`
  flex: 1;
  min-width: 0;
`;

const CardButton = styled.button<{ $active?: boolean; $cor: string }>`
  appearance: none;
  width: 100%;
  border: 1px solid ${(props) => (props.$active ? props.$cor : "#e6edf2")};
  background: ${(props) => (props.$active ? "#fff" : "#fff")};
  border-radius: 14px;
  padding: 14px 14px 12px;
  text-align: left;
  cursor: pointer;
  box-shadow: ${(props) =>
    props.$active
      ? `0 8px 20px ${props.$cor}33`
      : "0 4px 12px rgba(5, 61, 104, 0.05)"};
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: ${(props) => props.$cor};
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(5, 61, 104, 0.1);
    border-color: ${(props) => props.$cor};
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
`;

const IconBadge = styled.span<{ $cor: string; $active?: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: ${(props) => props.$cor};
  opacity: ${(props) => (props.$active ? 1 : 0.92)};
  flex-shrink: 0;
`;

const CardTitle = styled.strong<{ $active?: boolean }>`
  display: block;
  font-size: 15px;
  color: #053d68;
  font-weight: 700;
`;

const CardDesc = styled.span`
  display: block;
  font-size: 12px;
  color: #64748b;
  line-height: 1.35;
  padding-left: 46px;

  @media (max-width: 900px) {
    padding-left: 0;
  }
`;

const ActiveDot = styled.span<{ $cor: string }>`
  margin-left: auto;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => props.$cor};
  box-shadow: 0 0 0 3px ${(props) => props.$cor}33;
`;

type MenuItem = {
  key: string;
  titulo: string;
  descricao: string;
  rota: string;
  match: (rota: string) => boolean;
  cor: string;
  icon: React.ReactNode;
};

const MENU_ITEMS: MenuItem[] = [
  {
    key: "cadastro",
    titulo: "Cadastro",
    descricao: "Dados do município e prestadores",
    rota: "/indicadores/dados_municipio",
    cor: "#0085bd",
    icon: <FaBuilding size={16} />,
    match: (rota) => rota === "/indicadores/dados_municipio",
  },
  {
    key: "gestao",
    titulo: "Gestão",
    descricao: "Políticas, planos e controle social",
    rota: "/indicadores/gestao",
    cor: "#1caecc",
    icon: <FaClipboardList size={16} />,
    match: (rota) => rota === "/indicadores/gestao",
  },
  {
    key: "prestacao",
    titulo: "Prestação de Serviços",
    descricao: "Indicadores por eixo de saneamento",
    rota: "/indicadores/prestacao-servicos",
    cor: "#0277bd",
    icon: <FaWater size={16} />,
    match: (rota) =>
      rota === "/indicadores/prestacao-servicos" ||
      rota === "/indicadores/prestacao-servico-drenagem" ||
      rota === "/indicadores/prestacao-servico-esgoto" ||
      rota === "/indicadores/prestacao-servico-agua" ||
      rota === "/indicadores/prestacao-servico-residuos" ||
      rota === "/indicadores/prestacao-servico-institucional" ||
      rota === "/indicadores/prestacao-servicos-snis" ||
      rota === "/indicadores/prestacao-servicos-sinisa" ||
      rota === "/indicadores/residuos-indicadores-coleta" ||
      rota === "/indicadores/geral" ||
      rota === "/indicadores/financeiro-municipio" ||
      rota === "/indicadores/residuos-indicadores-unidade" ||
      rota === "/indicadores/agua-indicadores" ||
      rota === "/indicadores/esgoto-indicadores" ||
      rota === "/indicadores/drenagem-indicadores" ||
      rota === "/indicadores/balanco" ||
      rota === "/indicadores/qualidade" ||
      rota === "/indicadores/tarifa",
  },
  {
    key: "monitoramento",
    titulo: "Monitoramento",
    descricao: "Avaliação e relatórios consolidados",
    rota: "/indicadores/monitoramento-avaliacao",
    cor: "#00695c",
    icon: <FaChartPie size={16} />,
    match: (rota) => rota === "/indicadores/monitoramento-avaliacao",
  },
];

function MenuCard({
  item,
  active,
  onClick,
}: {
  item: MenuItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <CardButton type="button" $active={active} $cor={item.cor} onClick={onClick}>
      <CardTop>
        <IconBadge $cor={item.cor} $active={active}>
          {item.icon}
        </IconBadge>
        <CardTitle $active={active}>{item.titulo}</CardTitle>
        {active ? <ActiveDot $cor={item.cor} /> : null}
      </CardTop>
      <CardDesc>{item.descricao}</CardDesc>
    </CardButton>
  );
}

export default function MenuIndicadoresCadastro() {
  const [rota, setRota] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setIsClient(true);
    setRota(Router.pathname);

    const handleRouteChange = (url: string) => setRota(url);
    Router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      Router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const idx = MENU_ITEMS.findIndex((item) => item.match(rota));
    if (idx !== -1) setActiveIndex(idx);
  }, [rota]);

  if (!isClient) {
    return (
      <NavWrap>
        <NavInner>
          {MENU_ITEMS.map((item) => (
            <MenuCard
              key={item.key}
              item={item}
              active={false}
              onClick={() => Router.push(item.rota)}
            />
          ))}
        </NavInner>
      </NavWrap>
    );
  }

  const mobileItem = MENU_ITEMS[activeIndex] || MENU_ITEMS[0];

  return (
    <NavWrap>
      <NavInner>
        {MENU_ITEMS.map((item) => (
          <MenuCard
            key={item.key}
            item={item}
            active={item.match(rota)}
            onClick={() => Router.push(item.rota)}
          />
        ))}
      </NavInner>

      <MobileRow>
        <ArrowButton
          type="button"
          disabled={activeIndex <= 0}
          onClick={() => {
            const prev = Math.max(activeIndex - 1, 0);
            setActiveIndex(prev);
            Router.push(MENU_ITEMS[prev].rota);
          }}
        >
          <FaAngleLeft />
        </ArrowButton>

        <MobileSlot>
          <MenuCard
            item={mobileItem}
            active
            onClick={() => Router.push(mobileItem.rota)}
          />
        </MobileSlot>

        <ArrowButton
          type="button"
          disabled={activeIndex >= MENU_ITEMS.length - 1}
          onClick={() => {
            const next = Math.min(activeIndex + 1, MENU_ITEMS.length - 1);
            setActiveIndex(next);
            Router.push(MENU_ITEMS[next].rota);
          }}
        >
          <FaAngleRight />
        </ArrowButton>
      </MobileRow>
    </NavWrap>
  );
}
