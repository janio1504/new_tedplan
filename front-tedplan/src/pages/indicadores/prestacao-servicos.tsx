/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";
import {
  Container,
  BreadCrumbStyle,
} from "../../styles/indicadores";
import HeadIndicadores from "../../components/headIndicadores";
import MenuIndicadores from "../../components/MenuIndicadoresCadastro";
import Router from "next/router";
import { AuthContext } from "../../contexts/AuthContext";
import api from "../../services/api";
import { withSimisabAuth } from "../../utils/withSimisabAuth";
import Modelo from "../../img/modelo_home_prestacao_servicos.png";
import Institucional from "../../img/user_mun.png";
import MenuHorizontal from "../../components/MenuHorizontal";
import Link from "next/link";
import styled from "styled-components";
import { Footer } from "@/styles/dashboard-original";
import { DivCenter } from "../../styles/financeiro";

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

interface MunicipioProps {
  Imunicipio: IMunicipio[];
}

type EixoMenu = {
  key: string;
  titulo: string;
  rota: string;
  top: string;
  left: string;
};

const CircularContainer = styled.div`
  position: relative;
  width: min(92%, 560px);
  aspect-ratio: 1 / 0.974;
  margin: 24px auto 32px;
`;

const ModeloWrap = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;

  img {
    width: 100% !important;
    height: 100% !important;
    object-fit: contain;
  }
`;

const CenterIcon = styled.button`
  appearance: none;
  border: none;
  background: transparent;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  cursor: pointer;
  padding: 0;
  width: 26%;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover,
  &:focus-visible {
    transform: translate(-50%, -50%) scale(1.08);
    filter: brightness(1.06);
    outline: none;
  }

  img {
    width: 100% !important;
    height: 100% !important;
    object-fit: contain;
    border-radius: 50%;
  }
`;

const EixoHotspot = styled.button<{ $top: string; $left: string }>`
  appearance: none;
  border: none;
  background: transparent;
  position: absolute;
  top: ${(props) => props.$top};
  left: ${(props) => props.$left};
  width: 22%;
  aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
  z-index: 3;
  cursor: pointer;
  padding: 0;
  border-radius: 50%;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover,
  &:focus-visible {
    transform: translate(-50%, -50%) scale(1.06);
    box-shadow: 0 0 0 3px rgba(2, 119, 189, 0.28);
    outline: none;
  }
`;

const Tooltip = styled.span`
  position: absolute;
  top: -38px;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.18);
  padding: 8px 12px;
  border-radius: 6px;
  color: #053d68;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  z-index: 5;
  pointer-events: none;
`;

const EIXOS: EixoMenu[] = [
  {
    key: "agua",
    titulo: "Água",
    rota: "/indicadores/prestacao-servico-agua",
    top: "18%",
    left: "18%",
  },
  {
    key: "drenagem",
    titulo: "Drenagem",
    rota: "/indicadores/prestacao-servico-drenagem",
    top: "18%",
    left: "82%",
  },
  {
    key: "residuos",
    titulo: "Resíduos",
    rota: "/indicadores/prestacao-servico-residuos",
    top: "82%",
    left: "18%",
  },
  {
    key: "esgoto",
    titulo: "Esgoto",
    rota: "/indicadores/prestacao-servico-esgoto",
    top: "82%",
    left: "82%",
  },
];

export default function PrestacaoServicos({}: MunicipioProps) {
  const { usuario } = useContext(AuthContext);
  const [municipio, setMunicipio] = useState<IMunicipio | null>(null);
  const [hoverKey, setHoverKey] = useState<string | null>(null);

  useEffect(() => {
    if (usuario?.id_municipio) {
      getMunicipio();
    }
  }, [usuario]);

  async function getMunicipio() {
    try {
      const response = await api.get("getMunicipio", {
        params: { id_municipio: usuario.id_municipio },
      });
      setMunicipio(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Container>
      <HeadIndicadores usuarios={[]} />
      <MenuHorizontal municipio={municipio?.municipio_nome} />
      <MenuIndicadores />

      <DivCenter style={{ clear: "both", minHeight: "auto", alignItems: "center" }}>
        <BreadCrumbStyle $isCollapsed={false}>
          <nav>
            <ol>
              <li>
                <Link href="/indicadores/home_indicadores">Home</Link>
                <span> / </span>
              </li>
              <li>
                <span>Prestação de Serviços</span>
              </li>
            </ol>
          </nav>
        </BreadCrumbStyle>

        <CircularContainer>
          <ModeloWrap>
            <Image
              src={Modelo}
              alt="Menu de eixos de prestação de serviços"
              width={1000}
              height={974}
              priority
              sizes="(max-width: 640px) 92vw, 560px"
            />
          </ModeloWrap>

          <CenterIcon
            type="button"
            aria-label="Institucional"
            onClick={() =>
              Router.push("/indicadores/prestacao-servico-institucional")
            }
            onMouseEnter={() => setHoverKey("institucional")}
            onMouseLeave={() => setHoverKey(null)}
            onFocus={() => setHoverKey("institucional")}
            onBlur={() => setHoverKey(null)}
          >
            <Image
              src={Institucional}
              alt="Institucional"
              width={140}
              height={140}
              priority
            />
            {hoverKey === "institucional" ? (
              <Tooltip>Institucional</Tooltip>
            ) : null}
          </CenterIcon>

          {EIXOS.map((eixo) => (
            <EixoHotspot
              key={eixo.key}
              type="button"
              $top={eixo.top}
              $left={eixo.left}
              aria-label={eixo.titulo}
              onClick={() => Router.push(eixo.rota)}
              onMouseEnter={() => setHoverKey(eixo.key)}
              onMouseLeave={() => setHoverKey(null)}
              onFocus={() => setHoverKey(eixo.key)}
              onBlur={() => setHoverKey(null)}
            >
              {hoverKey === eixo.key ? <Tooltip>{eixo.titulo}</Tooltip> : null}
            </EixoHotspot>
          ))}
        </CircularContainer>
      </DivCenter>

      <Footer>&copy; Todos os direitos reservados</Footer>
    </Container>
  );
}

export const getServerSideProps = withSimisabAuth();
