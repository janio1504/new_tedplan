/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from "react";
import {
  Container,
  DivColRelatorios,
  DivRelatorios,
  BaixarRelatorio,
  TituloRelatorios,
  BreadCrumbStyle,
} from "../../styles/indicadores";
import Image from "next/image";
import HeadIndicadores from "../../components/headIndicadores";
import MenuIndicadores from "../../components/MenuIndicadoresCadastro";
import { AuthContext } from "../../contexts/AuthContext";
import api from "../../services/api";
import { DivCenter, DivForm, DivTituloForm } from "../../styles/financeiro";
import PrestacaoServicos from "../../img/icone_servicos.png";
import Gestao from "../../img/icone_gestao.png";
import Cadastro from "../../img/icone_cadastro.png";
import MenuHorizontal from "../../components/MenuHorizontal";
import Link from "next/link";
import { toast } from "react-toastify";
import { withSimisabAuth } from "../../utils/withSimisabAuth";
import { Footer } from "@/styles/dashboard-original";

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
  municipio?: IMunicipio[];
}

function firstItem<T>(data: T | T[] | null | undefined): T | null {
  if (!data) return null;
  return Array.isArray(data) ? data[0] ?? null : data;
}

export default function Monitoramento({}: MunicipioProps) {
  const { usuario, anoEditorSimisab } = useContext(AuthContext);
  const [dadosMunicipio, setDadosMunicipio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [gerandoCadastro, setGerandoCadastro] = useState(false);
  const [gerandoGestao, setGerandoGestao] = useState(false);
  const [gerandoPrestacao, setGerandoPrestacao] = useState(false);

  useEffect(() => {
    if (!usuario?.id_municipio) return;

    let cancelled = false;

    async function loadAll() {
      try {
        setLoading(true);
        const res = await api.get("getMunicipio", {
          params: { id_municipio: usuario.id_municipio },
        });
        if (!cancelled) {
          setDadosMunicipio(firstItem(res.data));
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Erro ao carregar dados do monitoramento:", error);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAll();

    return () => {
      cancelled = true;
    };
  }, [usuario?.id_municipio]);

  async function getDadosMunicipio() {
    try {
      const res = await api.get("getMunicipio", {
        params: { id_municipio: usuario?.id_municipio },
      });
      setDadosMunicipio(firstItem(res.data));
    } catch (error) {
      console.error(error);
    }
  }

  async function handleBaixarCadastro() {
    if (gerandoCadastro) return;

    try {
      if (!usuario?.id_municipio) {
        toast.warning("Município do usuário não identificado.", {
          position: "top-right",
          autoClose: 4000,
        });
        return;
      }

      const ano = anoEditorSimisab || new Date().getFullYear();
      setGerandoCadastro(true);
      const response = await api.get("relatorio/cadastro", {
        params: {
          id_municipio: usuario.id_municipio,
          ano,
        },
      });
      const { cadastroPDF } = await import("../../reports/Cadastro/cadastro");
      await cadastroPDF(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório de cadastro.", {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setGerandoCadastro(false);
    }
  }

  async function handleBaixarGestao() {
    if (gerandoGestao) return;

    try {
      if (!usuario?.id_municipio) {
        toast.warning("Município do usuário não identificado.", {
          position: "top-right",
          autoClose: 4000,
        });
        return;
      }

      const ano = anoEditorSimisab || new Date().getFullYear();
      setGerandoGestao(true);
      const response = await api.get("relatorio/gestao", {
        params: {
          id_municipio: usuario.id_municipio,
          ano,
        },
      });
      const { gestaoPDF } = await import("../../reports/Gestao/gestao");
      await gestaoPDF(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório de gestão.", {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setGerandoGestao(false);
    }
  }

  async function handleBaixarPrestacao() {
    if (gerandoPrestacao) return;

    try {
      if (!usuario?.id_municipio) {
        toast.warning("Município do usuário não identificado.", {
          position: "top-right",
          autoClose: 4000,
        });
        return;
      }

      const ano = anoEditorSimisab || new Date().getFullYear();
      setGerandoPrestacao(true);
      const response = await api.get("relatorio/prestacao-servicos", {
        params: {
          id_municipio: usuario.id_municipio,
          ano,
        },
      });
      const { prestacaoServicos } = await import(
        "../../reports/PrestacaoServicos/prestacaoServicos"
      );
      await prestacaoServicos(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório de prestação de serviços.", {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setGerandoPrestacao(false);
    }
  }

  return (
    <Container>
      <HeadIndicadores usuarios={[]} />
      <MenuHorizontal municipio={dadosMunicipio?.municipio_nome} />
      <MenuIndicadores />

      <DivCenter style={{ clear: "both" }}>
        <BreadCrumbStyle $isCollapsed={false}>
          <nav>
            <ol>
              <li>
                <Link href="/indicadores/home_indicadores">Home</Link>
                <span> / </span>
              </li>
              <li>
                <span>Monitoramento e Avaliação</span>
              </li>
            </ol>
          </nav>
        </BreadCrumbStyle>

        <DivForm>
          <DivTituloForm>
            Relatórios Atuais
            {loading ? " (carregando...)" : ""}
          </DivTituloForm>

          <DivRelatorios>
            <DivColRelatorios>
              <TituloRelatorios>
                <p>Módulo de</p>
                CADASTRO
              </TituloRelatorios>
              <Image src={Cadastro} alt="Cadastro" width={250} height={250} />
              <BaixarRelatorio onClick={handleBaixarCadastro}>
                {gerandoCadastro ? "Gerando..." : "Baixar"}
              </BaixarRelatorio>
            </DivColRelatorios>

            <DivColRelatorios>
              <TituloRelatorios>
                <p>Módulo de</p>
                GESTÃO
              </TituloRelatorios>
              <Image src={Gestao} alt="Gestão" width={250} height={250} />
              <BaixarRelatorio onClick={handleBaixarGestao}>
                {gerandoGestao ? "Gerando..." : "Baixar"}
              </BaixarRelatorio>
            </DivColRelatorios>

            <DivColRelatorios>
              <TituloRelatorios>
                <p>Módulo de</p>
                PRESTAÇÃO DE SERVIÇOS
              </TituloRelatorios>
              <Image
                src={PrestacaoServicos}
                alt="Prestação de Serviços"
                width={250}
                height={250}
              />
              <BaixarRelatorio onClick={handleBaixarPrestacao}>
                {gerandoPrestacao ? "Gerando..." : "Baixar"}
              </BaixarRelatorio>
            </DivColRelatorios>
          </DivRelatorios>
        </DivForm>
      </DivCenter>

      <Footer>&copy; Todos os direitos reservados</Footer>
    </Container>
  );
}
export const getServerSideProps = withSimisabAuth();
