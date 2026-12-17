/**
 * Configuração de fórmulas do Glossário SINISA - Módulo Abastecimento de Água
 * Fonte: INDICADORES_SINISA_ABASTECIMENTO_DE_AGUA_2024_v2.pdf
 *
 * CÓDIGO -> FÓRMULA DE CÁLCULO
 * Os códigos nas fórmulas referem-se a valor_indicador
 * da tabela indicador_municipio (convertido de string para número).
 */

export const FORMULAS_ABASTECIMENTO_AGUA: Record<string, string> = {
  IAG0001: "[(GTA0001 + GTA0002) / DFE0001] x 100",
  IAG0002: "(GTA0001 / DFE0002) x 100",
  IAG0003: "(GTA0002 / DFE0003) x 100",
  IAG0004: "[(GTA0009 + GTA0016 + GTA0013 + GTA0017) / OGM4006] x 100",
  IAG0005: "[(GTA0009 + GTA0013) / OGM4004] x 100",
  IAG0006: "[(GTA0016 + GTA0017) / OGM4005] x 100",
  IAG0007: "[(GTA0009 + GTA0016 + GTA0013 + GTA0017 + OGM5008 + OGM5026) / OGM4006] x 100",
  IAG0008: "[(GTA0009 + GTA0013 + OGM5008) / OGM4004] x 100",
  IAG0009: "[(GTA0016 + GTA0017 + OGM5026) / OGM4005] x 100",
  IAG0010: "[(GTA0008 + GTA0015 + GTA0019 + GTA0020 + GTA0021 + GTA0022 + OGM5008 + OGM5026 + OGM-X + OGM-Y) / (OGM4006 + OGM4003)] x 100",
  IAG0011: "[(GTA0008 + GTA0019 + GTA0021 + OGM5008 + OGM-X) / (OGM4004 + OGM4001)] x 100",
  IAG0012: "[(GTA0015 + GTA0020 + GTA0022 + OGM5026 + OGM-Y) / (OGM4005 + OGM4002)] x 100",
  IAG0013: "[(GTA0009 + GTA0016 + GTA0013 + GTA0017 + GTA0023 + GTA0024 + OGM5008 + OGM5026) / OGM4006] x 100",
  IAG0014: "[(GTA0009 + GTA0013 + GTA0023 + OGM5008) / OGM4004] x 100",
  IAG0015: "[(GTA0016 + GTA0017 + GTA0024 + OGM5026) / OGM4005] x 100",
  IAG1001: "{[(GTA1102 + GTA1102_A) / 2] / [(GTA0003 + GTA0003_A + GTA0005 + GTA0005_A) / 2]} x 1000",
  IAG1002: "[(GTA0008 + GTA0008_A + GTA0015 + GTA0015_A) / 2] / [(GTA0003 + GTA0003_A) / 2]",
  IAG1003: "{[(GTA0004 + GTA0004_A) / 2] / [(GTA0003 + GTA0003_A) / 2]} x 100",
  IAG1004: "{[(GTA0009 + GTA0009_A + GTA0016 + GTA0016_A) / 2] / [(GTA0008 + GTA0008_A + GTA0015 + GTA0015_A) / 2]} x 100",
  IAG1005: "[(SUM GTA2109 x 1000 x 1000) / (SUM GTA2107 x 365 x 24 x 60 x 60)] x 100",
  IAG1006: "{[(GTA1211 x 1000) / 365] / (SUM GTA2308)} x 100",
  IAG2001: "[GTA1214 / (GTA1001 + GTA1009 - GTA1203)] x 100",
  IAG2002: "(GTA1214 / GTA1211) x 100",
  IAG2003: "(GTA1005 / GTA1014) x 100",
  IAG2004: "{(GTA1214 / 12) / [(GTA0010 + GTA0010_A) / 2]} x 1000",
  IAG2005: "{[(GTA1221 - GTA1203) / 12] / [(GTA0008 + GTA0015 + GTA0008_A + GTA0015_A) / 2]} x 1000",
  IAG2006: "{[(GTA1211 + GTA1207) / 365] / [(GTA0001 + GTA0002 + GTA0001_A + GTA0002_A) / 2]} x 1000000",
  IAG2007: "{(GTA1209 / 365) / [(GTA0001 + GTA0002 + GTA0001_A + GTA0002_A) / 2]} x 1000000",
  IAG2008: "{[(GTA1001 + GTA1009 - GTA1203) / 12] / [(GTA0008 + GTA0015 + GTA0008_A + GTA0015_A) / 2]} x 1000",
  IAG2009: "{(GTA1211 / 12) / [(GTA0008 + GTA0015 + GTA0008_A + GTA0015_A) / 2]} x 1000",
  IAG2010: "[(GTA1211 + GTA1207) / (GTA1001 + GTA1009 - GTA1203)] x 100",
  IAG2011: "[GTA1221 / (GTA1001 + GTA1009)] x 100",
  IAG2012: "[(GTA1001 + GTA1009 - GTA1221) / (GTA1001 + GTA1009)] x 100",
  IAG2013: "[(GTA1001 + GTA1009 - GTA1207 - GTA1211 - GTA1203) / (GTA1001 + GTA1009)] x 100",
  IAG2014: "{(GTA1001 + GTA1009 - GTA1207 - GTA1211 - GTA1203) / [(GTA1102 + GTA1102_A) / 2]}",
  IAG2015: "{(GTA1001 + GTA1009 - GTA1207 - GTA1211 - GTA1203) / [(GTA0003 + GTA0003_A) / 2]}",
  IAG2016: "[GTA0006 / (GTA0003 + GTA0005)] x 100",
  IAG2017: "[GTA1217 / (GTA1001 + GTA1009)] x 100",
  IAG2018: "{GTA1217 / [(GTA0003 + GTA0003_A) / 2]}",
  IAG2019: "[GTA1218 / (GTA1001 + GTA1009)] x 100",
  IAG2020: "{GTA1218 / [(GTA0003 + GTA0003_A) / 2]}",
  IAG2021: "{GTA1218 / [(GTA1102 + GTA1102_A) / 2]}",
  IAG2022: "(GTA1215 / GTA1214) x 100",
  IAG2023: "GTA1301 / (GTA1001 + GTA1009)",
  IAG3001: "GTA3002 / GTA3001",
  IAG3002: "GTA3005 / GTA3003",
  IAG3003: "GTA3104 / GTA3103",
  IAG3004: "GTA3110 / GTA3001",
  IAG3005: "GTA3111 / GTA3003",
  IAG3006: "(GTA3107 / GTA3106) x 100",
  IAG3007: "{[(GTA3002 + GTA3005) / (GTA3001 + GTA3003)] / [(GTA0008 + GTA0015 + GTA0008_A + GTA0015_A) / 2]} x 100",
  IAG3008: "{(GTA3101 + GTA3102) / [(GTA0008 + GTA0015 + GTA0008_A + GTA0015_A) / 2]} x 100",
};

export const NOMES_ABASTECIMENTO_AGUA: Record<string, string> = {
  IAG0001: "Atendimento da população total com rede de abastecimento de água",
  IAG0002: "Atendimento da população urbana com rede de abastecimento de água",
  IAG0003: "Atendimento da população rural com rede de abastecimento de água",
  IAG0004: "Atendimento dos domicílios totais com rede de abastecimento de água",
  IAG0005: "Atendimento dos domicílios urbanos com rede de abastecimento de água",
  IAG0006: "Atendimento dos domicílios rurais com rede de abastecimento de água",
  IAG0007: "Atendimento dos domicílios totais com rede de abastecimento de água e soluções alternativas",
  IAG0008: "Atendimento dos domicílios urbanos com rede de abastecimento de água e soluções alternativas",
  IAG0009: "Atendimento dos domicílios rurais com rede de abastecimento de água e soluções alternativas",
  IAG0010: "Cobertura total com abastecimento de água",
  IAG0011: "Cobertura urbana com abastecimento de água",
  IAG0012: "Cobertura rural com abastecimento de água",
  IAG0013: "Cobertura domiciliar total com abastecimento de água",
  IAG0014: "Cobertura domiciliar urbana com abastecimento de água",
  IAG0015: "Cobertura domiciliar rural com abastecimento de água",
  IAG1001: "Extensão de rede de distribuição de água por ligação",
  IAG1002: "Densidade de economias de água por ligação",
  IAG1003: "Incidência da hidrometração de água",
  IAG1004: "Incidência das economias residenciais ativas de água",
  IAG1005: "Utilização da capacidade potencial das unidades de tratamento de água",
  IAG1006: "Utilização da capacidade potencial da reservação de água tratada",
  IAG2001: "Micromedição de água em relação ao volume disponibilizado para distribuição",
  IAG2002: "Micromedição do volume de água consumido",
  IAG2003: "Macromedição do volume de água de entrada no sistema de distribuição",
  IAG2004: "Consumo micromedido de água por economia",
  IAG2005: "Consumo de água faturado por economia",
  IAG2006: "Consumo total médio per capita de água",
  IAG2007: "Consumo residencial médio per capita de água",
  IAG2008: "Volume de água disponibilizado para distribuição por economia",
  IAG2009: "Consumo total médio de água por economia",
  IAG2010: "Consumo de água em relação ao volume disponibilizado para distribuição",
  IAG2011: "Volume faturado de água em relação ao volume de entrada no sistema de distribuição",
  IAG2012: "Perdas de faturamento de água",
  IAG2013: "Perdas totais de água na distribuição",
  IAG2014: "Perdas totais lineares de água na rede de distribuição",
  IAG2015: "Perdas totais de água por ligação",
  IAG2016: "Incidência de ligações de água setorizadas",
  IAG2017: "Perdas aparentes de água",
  IAG2018: "Perdas aparentes de água por ligação",
  IAG2019: "Perdas reais de água",
  IAG2020: "Perdas reais de água por ligação",
  IAG2021: "Perdas reais lineares de água na rede de distribuição",
  IAG2022: "Submedição de água por imprecisão de hidrômetros",
  IAG2023: "Consumo médio de energia elétrica no serviço de abastecimento de água",
  IAG3001: "Economias ativas de água atingidas por paralisações",
  IAG3002: "Economias ativas de água atingidas por interrupções sistemáticas",
  IAG3003: "Tempo médio de reparo de vazamentos de água",
  IAG3004: "Duração média das paralisações",
  IAG3005: "Duração média das interrupções sistemáticas",
  IAG3006: "Incidência de pedidos de ligações de água executados",
  IAG3007: "Incidência de economias atingidas por intermitências",
  IAG3008: "Reclamações de falta de água e vazamentos água por economia",
};

export function getNomeAgua(codigo: string): string | undefined {
  return NOMES_ABASTECIMENTO_AGUA[codigo];
}

export type CodigoFormulaAgua = keyof typeof FORMULAS_ABASTECIMENTO_AGUA;

export function getFormulaAgua(codigo: string): string | undefined {
  return FORMULAS_ABASTECIMENTO_AGUA[codigo];
}

export function isCodigoCalculadoAgua(codigo: string): boolean {
  return codigo in FORMULAS_ABASTECIMENTO_AGUA;
}

/** Lista de códigos calculados por fórmula (Abastecimento de Água) */
export const CODIGOS_CALCULADOS_AGUA = Object.keys(FORMULAS_ABASTECIMENTO_AGUA);

export function getLabelAgua(codigo: string): string {
  const nome = NOMES_ABASTECIMENTO_AGUA[codigo];
  return nome ? `${codigo} - ${nome}` : codigo;
}
