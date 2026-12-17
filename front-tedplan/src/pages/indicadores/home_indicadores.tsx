import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  Container,
  StatusMunicipio,
} from "../../styles/indicadores";
import HeadIndicadores from "../../components/headIndicadores";
import MenuIndicadores from "../../components/MenuIndicadoresCadastro";
import Router from "next/router";
import { AuthContext } from "../../contexts/AuthContext";
import api from "../../services/api";
import { getAPIClient } from "../../services/axios";
import MenuHorizontal from "../../components/MenuHorizontal";
import { Footer } from "@/styles/dashboard-original";
import { withSimisabAuth } from "../../utils/withSimisabAuth";
import {
  FaChartBar,
  FaCheckCircle,
  FaClipboardList,
  FaExclamationCircle,
  FaHome,
  FaMapMarkedAlt,
  FaSyncAlt,
  FaToilet,
  FaUsers,
  FaWater,
} from "react-icons/fa";
import { MdOutlineWaterDrop, MdOutlineDelete, MdOutlineAccountBalance } from "react-icons/md";
import { WiRaindrops } from "react-icons/wi";
import { Chart } from "react-google-charts";

interface IMunicipio {
  id_municipio: string;
  municipio_codigo_ibge: string;
  municipio_nome: string;
  municipio_nome_prefeito?: string;
  municipio_prefeito?: string;
  aa_natureza_juridica?: string;
  es_natureza_juridica?: string;
  da_natureza_juridica?: string;
  rs_natureza_juridica?: string;
  id_ps_abastecimento_agua?: string;
  id_ps_esgotamento_sanitario?: string;
  id_ps_drenagem_aguas_pluviais?: string;
  id_ps_residuo_solido?: string;
  id_regulador_fiscalizador_ss?: string;
  id_responsavel_simisab?: string;
  dd_populacao_urbana?: string;
  dd_populacao_rural?: string;
  dd_populacao_total?: string;
  dd_total_moradias?: string;
  OGM0005?: string;
  possui_conselho?: string;
}

type EixoStatus = {
  id: string;
  nome: string;
  rota: string;
  cadastrado: boolean;
  icon: React.ReactNode;
  cor: string;
};

const ANO_ATUAL = new Date().getFullYear();

function formatNumber(value?: string | number | null) {
  if (value === null || value === undefined || value === "") return "—";
  const num = typeof value === "number" ? value : Number(String(value).replace(/\./g, "").replace(",", "."));
  if (Number.isNaN(num)) return String(value);
  return num.toLocaleString("pt-BR");
}

function hasValue(value?: string | null) {
  return Boolean(value && String(value).trim() && String(value).trim() !== "null");
}

function parsePopulacao(value?: string | null) {
  if (!value) return 0;
  const num = Number(String(value).replace(/\./g, "").replace(",", "."));
  return Number.isNaN(num) ? 0 : num;
}

export default function HomeIndicadores() {
  const { usuario, anoEditorSimisab, authLoading } = useContext(AuthContext);
  const anoReferencia = anoEditorSimisab || ANO_ATUAL;

  const [dadosMunicipio, setDadosMunicipio] = useState<IMunicipio | null>(null);
  const [estatisticas, setEstatisticas] = useState({
    totalMunicipios: 0,
    municipiosPreenchidos: 0,
    percentualPreenchimento: 0,
  });
  const [gestaoResumo, setGestaoResumo] = useState({
    politicas: 0,
    planos: 0,
    participacoes: 0,
    temGestao: false,
  });
  const [indicadoresPreenchidos, setIndicadoresPreenchidos] = useState(0);
  const [loading, setLoading] = useState(true);
  const idMunicipio = usuario?.id_municipio;

  useEffect(() => {
    // Aguarda hidratação do usuário/permissões para evitar cancelar o 1º fetch no login
    if (authLoading || !idMunicipio) {
      if (!authLoading && !idMunicipio) setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      try {
        await Promise.all([
          getMunicipio(() => cancelled),
          getEstatisticas(() => cancelled),
          getGestaoResumo(() => cancelled),
          getIndicadoresMunicipio(() => cancelled),
        ]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [authLoading, idMunicipio, anoReferencia]);

  async function getMunicipio(isCancelled?: () => boolean) {
    if (!idMunicipio) return;

    try {
      const response = await api.get("/getMunicipio", {
        params: { id_municipio: idMunicipio },
      });
      if (isCancelled?.()) return;
      setDadosMunicipio(response.data);
    } catch (error) {
      if (!isCancelled?.()) {
        console.error("Erro ao carregar município:", error);
      }
    }
  }

  async function getEstatisticas(isCancelled?: () => boolean) {
    try {
      const apiClient = getAPIClient();

      const [totalResponse, preenchidosResponse] = await Promise.all([
        apiClient.get("/municipios/count"),
        apiClient.get("/indicadores-municipio/count-municipios-ativos"),
      ]);

      if (isCancelled?.()) return;

      const totalMunicipios = totalResponse.data || 0;
      const municipiosPreenchidos = preenchidosResponse.data || 0;
      const percentual =
        totalMunicipios > 0
          ? Math.round((municipiosPreenchidos / totalMunicipios) * 100)
          : 0;

      setEstatisticas({
        totalMunicipios,
        municipiosPreenchidos,
        percentualPreenchimento: percentual,
      });
    } catch (error) {
      if (isCancelled?.()) return;
      console.error("Erro ao buscar estatísticas:", error);
      setEstatisticas({
        totalMunicipios: 0,
        municipiosPreenchidos: 0,
        percentualPreenchimento: 0,
      });
    }
  }

  async function getGestaoResumo(isCancelled?: () => boolean) {
    if (!idMunicipio) return;

    try {
      const params = { id_municipio: idMunicipio };
      const [politicasRes, planosRes, participacaoRes, gestaoRes] =
        await Promise.all([
          api.get("getPoliticas", { params }).catch(() => ({ data: [] })),
          api.get("getPlanos", { params }).catch(() => ({ data: [] })),
          api
            .get("getParticipacaoControleSocial", { params })
            .catch(() => ({ data: [] })),
          api.get("/getGestao", { params }).catch(() => ({ data: [] })),
        ]);

      if (isCancelled?.()) return;

      setGestaoResumo({
        politicas: Array.isArray(politicasRes.data) ? politicasRes.data.length : 0,
        planos: Array.isArray(planosRes.data) ? planosRes.data.length : 0,
        participacoes: Array.isArray(participacaoRes.data)
          ? participacaoRes.data.length
          : 0,
        temGestao: Array.isArray(gestaoRes.data) && gestaoRes.data.length > 0,
      });
    } catch (error) {
      if (!isCancelled?.()) {
        console.error("Erro ao buscar resumo de gestão:", error);
      }
    }
  }

  async function getIndicadoresMunicipio(isCancelled?: () => boolean) {
    if (!idMunicipio) return;

    try {
      const response = await api.get(
        `/indicadores-municipio/municipio/${idMunicipio}?ano=${anoReferencia}`
      );
      if (isCancelled?.()) return;
      const dados = Array.isArray(response.data) ? response.data : [];
      const preenchidos = dados.filter((item: { valor_indicador?: unknown }) => {
        const valor = item?.valor_indicador;
        return (
          valor !== null &&
          valor !== undefined &&
          String(valor).trim() !== ""
        );
      }).length;
      setIndicadoresPreenchidos(preenchidos);
    } catch (error) {
      if (isCancelled?.()) return;
      console.error("Erro ao buscar indicadores do município:", error);
      setIndicadoresPreenchidos(0);
    }
  }

  async function atualizarDashboard() {
    setLoading(true);
    try {
      await Promise.all([
        getMunicipio(),
        getEstatisticas(),
        getGestaoResumo(),
        getIndicadoresMunicipio(),
      ]);
    } finally {
      setLoading(false);
    }
  }

  const eixos: EixoStatus[] = useMemo(
    () => [
      {
        id: "agua",
        nome: "Água",
        rota: "/indicadores/prestacao-servico-agua",
        cadastrado: hasValue(dadosMunicipio?.id_ps_abastecimento_agua) ||
          hasValue(dadosMunicipio?.aa_natureza_juridica),
        icon: <MdOutlineWaterDrop size={28} />,
        cor: "#1e88e5",
      },
      {
        id: "esgoto",
        nome: "Esgoto",
        rota: "/indicadores/prestacao-servico-esgoto",
        cadastrado: hasValue(dadosMunicipio?.id_ps_esgotamento_sanitario) ||
          hasValue(dadosMunicipio?.es_natureza_juridica),
        icon: <FaToilet size={24} />,
        cor: "#6a1b9a",
      },
      {
        id: "drenagem",
        nome: "Drenagem",
        rota: "/indicadores/prestacao-servico-drenagem",
        cadastrado: hasValue(dadosMunicipio?.id_ps_drenagem_aguas_pluviais) ||
          hasValue(dadosMunicipio?.da_natureza_juridica),
        icon: <WiRaindrops size={34} />,
        cor: "#00838f",
      },
      {
        id: "residuos",
        nome: "Resíduos",
        rota: "/indicadores/prestacao-servico-residuos",
        cadastrado: hasValue(dadosMunicipio?.id_ps_residuo_solido) ||
          hasValue(dadosMunicipio?.rs_natureza_juridica),
        icon: <MdOutlineDelete size={28} />,
        cor: "#ef6c00",
      },
      {
        id: "institucional",
        nome: "Institucional",
        rota: "/indicadores/prestacao-servico-institucional",
        cadastrado:
          hasValue(dadosMunicipio?.id_regulador_fiscalizador_ss) ||
          hasValue(dadosMunicipio?.id_responsavel_simisab),
        icon: <MdOutlineAccountBalance size={26} />,
        cor: "#2e7d32",
      },
    ],
    [dadosMunicipio]
  );

  const cadastroItens = useMemo(() => {
    const itens = [
      {
        label: "Dados demográficos",
        ok: hasValue(dadosMunicipio?.dd_populacao_total),
      },
      {
        label: "Prestador de água",
        ok: hasValue(dadosMunicipio?.id_ps_abastecimento_agua),
      },
      {
        label: "Prestador de esgoto",
        ok: hasValue(dadosMunicipio?.id_ps_esgotamento_sanitario),
      },
      {
        label: "Prestador de drenagem",
        ok: hasValue(dadosMunicipio?.id_ps_drenagem_aguas_pluviais),
      },
      {
        label: "Prestador de resíduos",
        ok: hasValue(dadosMunicipio?.id_ps_residuo_solido),
      },
      {
        label: "Regulador / fiscalizador",
        ok: hasValue(dadosMunicipio?.id_regulador_fiscalizador_ss),
      },
      {
        label: "Responsável SIMISAB",
        ok: hasValue(dadosMunicipio?.id_responsavel_simisab),
      },
    ];
    const concluidos = itens.filter((i) => i.ok).length;
    const percentual = Math.round((concluidos / itens.length) * 100);
    return { itens, concluidos, percentual };
  }, [dadosMunicipio]);

  const gestaoPercentual = useMemo(() => {
    const checks = [
      gestaoResumo.temGestao,
      gestaoResumo.politicas > 0,
      gestaoResumo.planos > 0,
      gestaoResumo.participacoes > 0,
    ];
    const ok = checks.filter(Boolean).length;
    return Math.round((ok / checks.length) * 100);
  }, [gestaoResumo]);

  const statusRelatorio = useMemo(() => {
    if (indicadoresPreenchidos > 0 || gestaoResumo.planos > 0) {
      return { label: "EM ANDAMENTO", cor: "#f9a825", bg: "#fff8e1" };
    }
    return { label: "PENDENTE", cor: "#c62828", bg: "#ffebee" };
  }, [indicadoresPreenchidos, gestaoResumo.planos]);

  const eixosCadastrados = eixos.filter((eixo) => eixo.cadastrado).length;

  const dadosGraficoResumo = useMemo(
    () => [
      ["Categoria", "Quantidade", { role: "style" }],
      ["Políticas", gestaoResumo.politicas, "#0085bd"],
      ["Planos", gestaoResumo.planos, "#1caecc"],
      ["Participações", gestaoResumo.participacoes, "#0277bd"],
      [`Indicadores ${anoReferencia}`, indicadoresPreenchidos, "#00695c"],
      ["Eixos com prestador", eixosCadastrados, "#2e7d32"],
    ],
    [
      gestaoResumo.politicas,
      gestaoResumo.planos,
      gestaoResumo.participacoes,
      indicadoresPreenchidos,
      eixosCadastrados,
      anoReferencia,
    ]
  );

  const dadosGraficoSistema = useMemo(() => {
    const ativos = estatisticas.municipiosPreenchidos || 0;
    const pendentes = Math.max(
      (estatisticas.totalMunicipios || 0) - ativos,
      0
    );
    return [
      ["Situação", "Municípios"],
      ["Ativos", ativos],
      ["Pendentes", pendentes],
    ];
  }, [estatisticas]);

  const popUrbana = parsePopulacao(dadosMunicipio?.dd_populacao_urbana);
  const popRural = parsePopulacao(dadosMunicipio?.dd_populacao_rural);
  const temPopulacao = popUrbana > 0 || popRural > 0;

  const dadosGraficoPopulacao = useMemo(
    () => [
      ["Tipo", "Habitantes"],
      ["Urbana", popUrbana],
      ["Rural", popRural],
    ],
    [popUrbana, popRural]
  );

  const opcoesResumo = {
    title: "Resumo do preenchimento municipal",
    titleTextStyle: { color: "#053d68", fontSize: 14, bold: true },
    legend: { position: "none" },
    chartArea: { width: "75%", height: "68%" },
    hAxis: {
      textStyle: { color: "#475569", fontSize: 11 },
    },
    vAxis: {
      minValue: 0,
      format: "#",
      textStyle: { color: "#475569", fontSize: 12 },
    },
    backgroundColor: "transparent",
    bar: { groupWidth: "55%" },
  };

  const opcoesSistema = {
    title: "Municípios no sistema",
    titleTextStyle: { color: "#053d68", fontSize: 14, bold: true },
    pieHole: 0.45,
    colors: ["#2e7d32", "#f9a825"],
    legend: { position: "bottom", textStyle: { color: "#475569" } },
    chartArea: { width: "90%", height: "75%" },
    backgroundColor: "transparent",
    pieSliceText: "value",
  };

  const opcoesPopulacao = {
    title: "População urbana x rural",
    titleTextStyle: { color: "#053d68", fontSize: 14, bold: true },
    pieHole: 0.45,
    colors: ["#1e88e5", "#00838f"],
    legend: { position: "bottom", textStyle: { color: "#475569" } },
    chartArea: { width: "90%", height: "75%" },
    backgroundColor: "transparent",
    pieSliceText: "percentage",
  };

  const nomeMunicipio = dadosMunicipio?.municipio_nome || "seu município";
  const prefeito =
    dadosMunicipio?.municipio_prefeito ||
    dadosMunicipio?.municipio_nome_prefeito;

  return (
    <>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dashboard {
          max-width: 1180px;
          margin: 0 auto;
          padding: 24px 20px 48px;
          color: #1a2b3c;
          animation: fadeUp 0.45s ease;
          clear: both;
        }

        .hero {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
          padding: 28px 32px;
          border-radius: 16px;
          background: linear-gradient(135deg, #053d68 0%, #0085bd 55%, #1caecc 100%);
          color: #fff;
          box-shadow: 0 10px 28px rgba(0, 133, 189, 0.28);
          position: relative;
          overflow: hidden;
        }

        .hero::after {
          content: "";
          position: absolute;
          right: -40px;
          top: -40px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }

        .hero-title {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 8px;
          letter-spacing: -0.02em;
        }

        .hero-sub {
          margin: 0;
          opacity: 0.92;
          font-size: 15px;
          max-width: 560px;
          line-height: 1.5;
        }

        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 999px;
          padding: 6px 12px;
          font-size: 13px;
        }

        .refresh-btn {
          background: rgba(255, 255, 255, 0.16);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 10px;
          padding: 10px 16px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s ease;
          z-index: 1;
          white-space: nowrap;
        }

        .refresh-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.28);
        }

        .refresh-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .spin {
          width: 14px;
          height: 14px;
          border: 2px solid #fff;
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #053d68;
          margin: 0 0 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .kpi-card {
          background: #fff;
          border-radius: 14px;
          padding: 20px 18px;
          border: 1px solid #e6edf2;
          box-shadow: 0 4px 14px rgba(5, 61, 104, 0.06);
          position: relative;
          overflow: hidden;
          min-height: 150px;
        }

        .kpi-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
        }

        .kpi-card.blue::before {
          background: linear-gradient(90deg, #0085bd, #42a5f5);
        }
        .kpi-card.green::before {
          background: linear-gradient(90deg, #2e7d32, #66bb6a);
        }
        .kpi-card.amber::before {
          background: linear-gradient(90deg, #f9a825, #ffd54f);
        }
        .kpi-card.teal::before {
          background: linear-gradient(90deg, #00838f, #26c6da);
        }

        .kpi-value {
          font-size: 36px;
          font-weight: 800;
          line-height: 1.1;
          margin: 8px 0;
        }

        .kpi-card.blue .kpi-value {
          color: #0085bd;
        }
        .kpi-card.green .kpi-value {
          color: #2e7d32;
        }
        .kpi-card.amber .kpi-value {
          color: #f9a825;
        }
        .kpi-card.teal .kpi-value {
          color: #00838f;
        }

        .kpi-label {
          font-size: 15px;
          font-weight: 600;
          color: #334155;
        }

        .kpi-hint {
          margin-top: 8px;
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }

        .kpi-icon {
          position: absolute;
          right: 14px;
          top: 18px;
          opacity: 0.12;
          font-size: 34px;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 16px;
          margin-bottom: 28px;
        }

        .panel {
          background: #fff;
          border-radius: 14px;
          padding: 22px;
          border: 1px solid #e6edf2;
          box-shadow: 0 4px 14px rgba(5, 61, 104, 0.06);
        }

        .demo-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .demo-item {
          background: #f7fafc;
          border-radius: 12px;
          padding: 14px;
          border: 1px solid #eef2f6;
        }

        .demo-item span {
          display: block;
          font-size: 12px;
          color: #64748b;
          margin-bottom: 4px;
        }

        .demo-item strong {
          font-size: 20px;
          color: #053d68;
        }

        .progress-wrap {
          margin-top: 8px;
        }

        .progress-head {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #475569;
          margin-bottom: 6px;
        }

        .progress-bar {
          height: 10px;
          background: #e8eef3;
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #0085bd, #1caecc);
          transition: width 0.4s ease;
        }

        .check-list {
          list-style: none;
          margin: 14px 0 0;
          padding: 0;
          display: grid;
          gap: 8px;
        }

        .check-list li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #334155;
        }

        .ok {
          color: #2e7d32;
        }
        .pending {
          color: #c62828;
        }

        .gestao-stats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 14px;
        }

        .gestao-stat {
          background: #f7fafc;
          border-radius: 12px;
          padding: 14px;
          text-align: center;
          border: 1px solid #eef2f6;
        }

        .gestao-stat strong {
          display: block;
          font-size: 26px;
          color: #0085bd;
          margin-bottom: 2px;
        }

        .gestao-stat span {
          font-size: 13px;
          color: #64748b;
        }

        .atalho {
          background: #fff;
          border: 1px solid #e6edf2;
          border-radius: 14px;
          padding: 18px;
          cursor: pointer;
          text-align: left;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          box-shadow: 0 4px 14px rgba(5, 61, 104, 0.05);
        }

        .atalho:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(5, 61, 104, 0.12);
        }

        .atalho h3 {
          margin: 0 0 6px;
          font-size: 16px;
          color: #053d68;
        }

        .atalho p {
          margin: 0;
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }

        .eixos {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 12px;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 16px;
          margin-bottom: 28px;
        }

        .chart-panel {
          background: #fff;
          border-radius: 14px;
          padding: 18px 16px 8px;
          border: 1px solid #e6edf2;
          box-shadow: 0 4px 14px rgba(5, 61, 104, 0.06);
          min-height: 320px;
        }

        .chart-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 260px;
          color: #64748b;
          font-size: 14px;
          text-align: center;
          padding: 20px;
        }

        .eixo {
          background: #fff;
          border: 1px solid #e6edf2;
          border-radius: 14px;
          padding: 16px 12px;
          text-align: center;
          cursor: pointer;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .eixo:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(5, 61, 104, 0.1);
        }

        .eixo-icon {
          width: 52px;
          height: 52px;
          margin: 0 auto 10px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .eixo strong {
          display: block;
          color: #053d68;
          font-size: 14px;
          margin-bottom: 6px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 8px;
          border-radius: 999px;
        }

        .badge.ok {
          background: #e8f5e9;
          color: #2e7d32;
        }

        .badge.pend {
          background: #fff3e0;
          color: #ef6c00;
        }

        .status-banner {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .status-pill {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.04em;
          padding: 6px 12px;
          border-radius: 999px;
        }

        @media (max-width: 1100px) {
          .eixos {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .two-col,
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 720px) {
          .hero {
            flex-direction: column;
            padding: 22px;
          }
          .hero-title {
            font-size: 22px;
          }
          .eixos,
          .demo-grid,
          .gestao-stats {
            grid-template-columns: 1fr;
          }
          .dashboard {
            padding: 16px 14px 40px;
          }
        }
      `}</style>

      <Container>
        <HeadIndicadores usuarios={[]} />
        <MenuHorizontal municipio={dadosMunicipio?.municipio_nome} />

        <StatusMunicipio>
          <div className="status-banner">
            <span>
              Relatório SIMISAB — ano {anoReferencia}
            </span>
            <span
              className="status-pill"
              style={{
                color: statusRelatorio.cor,
                background: statusRelatorio.bg,
              }}
            >
              {statusRelatorio.label}
            </span>
          </div>
        </StatusMunicipio>

        <MenuIndicadores />

        <div className="dashboard">
          <section className="hero">
            <div>
              <h1 className="hero-title">
                Painel de Indicadores — {nomeMunicipio}
              </h1>
              <p className="hero-sub">
                Acompanhe o preenchimento do SIMISAB, o avanço da gestão municipal
                e acesse rapidamente os módulos de cadastro, prestação de serviços
                e monitoramento.
              </p>
              <div className="hero-meta">
                <span className="chip">
                  <FaHome /> Ano de referência {anoReferencia}
                </span>
                {prefeito ? (
                  <span className="chip">
                    <FaUsers /> Prefeito(a): {prefeito}
                  </span>
                ) : null}
                {dadosMunicipio?.municipio_codigo_ibge ? (
                  <span className="chip">
                    <FaMapMarkedAlt /> IBGE {dadosMunicipio.municipio_codigo_ibge}
                  </span>
                ) : null}
              </div>
            </div>

            <button
              className="refresh-btn"
              onClick={atualizarDashboard}
              disabled={loading}
              type="button"
            >
              {loading ? (
                <>
                  <span className="spin" />
                  Atualizando...
                </>
              ) : (
                <>
                  <FaSyncAlt />
                  Atualizar
                </>
              )}
            </button>
          </section>

          <h2 className="section-title">
            <FaChartBar /> Gráficos
          </h2>
          <div className="charts-grid">
            <section className="chart-panel">
              <Chart
                chartType="ColumnChart"
                width="100%"
                height="300px"
                data={dadosGraficoResumo}
                options={opcoesResumo}
                loader={<div className="chart-empty">Carregando gráfico...</div>}
              />
            </section>

            <section className="chart-panel">
              {temPopulacao ? (
                <Chart
                  chartType="PieChart"
                  width="100%"
                  height="300px"
                  data={dadosGraficoPopulacao}
                  options={opcoesPopulacao}
                  loader={<div className="chart-empty">Carregando gráfico...</div>}
                />
              ) : (
                <Chart
                  chartType="PieChart"
                  width="100%"
                  height="300px"
                  data={dadosGraficoSistema}
                  options={opcoesSistema}
                  loader={<div className="chart-empty">Carregando gráfico...</div>}
                />
              )}
            </section>
          </div>

          <div className="two-col">
            <section className="panel">
              <h2 className="section-title">
                <FaUsers /> Retrato do município
              </h2>
              <div className="demo-grid">
                <div className="demo-item">
                  <span>População total</span>
                  <strong>
                    {formatNumber(dadosMunicipio?.dd_populacao_total)}
                  </strong>
                </div>
                <div className="demo-item">
                  <span>População urbana</span>
                  <strong>
                    {formatNumber(dadosMunicipio?.dd_populacao_urbana)}
                  </strong>
                </div>
                <div className="demo-item">
                  <span>População rural</span>
                  <strong>
                    {formatNumber(dadosMunicipio?.dd_populacao_rural)}
                  </strong>
                </div>
                <div className="demo-item">
                  <span>Total de moradias</span>
                  <strong>
                    {formatNumber(dadosMunicipio?.dd_total_moradias)}
                  </strong>
                </div>
              </div>

              <div className="progress-wrap" style={{ marginTop: 18 }}>
                <div className="progress-head">
                  <span>Completude do cadastro</span>
                  <strong>{cadastroItens.percentual}%</strong>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${cadastroItens.percentual}%` }}
                  />
                </div>
              </div>

              <ul className="check-list">
                {cadastroItens.itens.map((item) => (
                  <li key={item.label}>
                    {item.ok ? (
                      <FaCheckCircle className="ok" />
                    ) : (
                      <FaExclamationCircle className="pending" />
                    )}
                    {item.label}
                  </li>
                ))}
              </ul>
            </section>

            <section className="panel">
              <h2 className="section-title">
                <FaClipboardList /> Gestão municipal
              </h2>
              <div className="progress-wrap">
                <div className="progress-head">
                  <span>Avanço da gestão</span>
                  <strong>{gestaoPercentual}%</strong>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${gestaoPercentual}%`,
                      background: "linear-gradient(90deg, #00695c, #26a69a)",
                    }}
                  />
                </div>
              </div>

              <div className="gestao-stats">
                <div className="gestao-stat">
                  <strong>{gestaoResumo.politicas}</strong>
                  <span>Políticas</span>
                </div>
                <div className="gestao-stat">
                  <strong>{gestaoResumo.planos}</strong>
                  <span>Planos</span>
                </div>
                <div className="gestao-stat">
                  <strong>{gestaoResumo.participacoes}</strong>
                  <span>Participações</span>
                </div>
                <div className="gestao-stat">
                  <strong>{gestaoResumo.temGestao ? "Sim" : "Não"}</strong>
                  <span>Dados de gestão</span>
                </div>
              </div>

              <button
                type="button"
                className="atalho"
                style={{ width: "100%", marginTop: 16 }}
                onClick={() => Router.push("/indicadores/gestao")}
              >
                <h3>Continuar preenchimento da Gestão</h3>
                <p>Políticas públicas, planos e controle social</p>
              </button>
            </section>
          </div>

          <h2 className="section-title">
            <FaWater /> Prestação de serviços por eixo
          </h2>
          <div className="eixos">
            {eixos.map((eixo) => (
              <button
                key={eixo.id}
                type="button"
                className="eixo"
                onClick={() => Router.push(eixo.rota)}
              >
                <div
                  className="eixo-icon"
                  style={{ background: eixo.cor }}
                >
                  {eixo.icon}
                </div>
                <strong>{eixo.nome}</strong>
                <span className={`badge ${eixo.cadastrado ? "ok" : "pend"}`}>
                  {eixo.cadastrado ? "Prestador cadastrado" : "Pendente"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <Footer>&copy; Todos os direitos reservados</Footer>
      </Container>
    </>
  );
}

export const getServerSideProps = withSimisabAuth();
