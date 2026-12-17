/**
 * Configuração de fórmulas do Glossário SINISA - Módulo Esgotamento Sanitário
 * Fonte: INDICADORES_SINISA_ESGOTAMENTOSANITRIO_EIXO_ESGOTO.pdf
 *
 * CÓDIGO -> FÓRMULA DE CÁLCULO
 * Os códigos nas fórmulas referem-se a valor_indicador
 * da tabela indicador_municipio (convertido de string para número).
 */

export const FORMULAS_ESGOTO_SANITARIO: Record<string, string> = {
  IES0001: "[(GTE0001 + GTE0002) / DFE0001] x 100",
  IES0002: "(GTE0001 / DFE0002) x 100",
  IES0003: "(GTE0002 / DFE0003) x 100",
  IES0004: "[(GTE0008 + GTE0018 + GTE0012 + GTE0020) / OGM4006] x 100",
  IES0005: "[(GTE0008 + GTE0012) / OGM4004] x 100",
  IES0006: "[(GTE0018 + GTE0020) / OGM4005] x 100",
  IES0007: "[(GTE0009 + GTE0019 + GTE0013 + GTE0021) / OGM4006] x 100",
  IES0008: "[(GTE0009 + GTE0013) / OGM4004] x 100",
  IES0009: "[(GTE0019 + GTE0021) / OGM4005] x 100",
  IES0010: "[(GTE0009 + GTE0019 + GTE0013 + GTE0021 + OGM5107 + OGM5124) / OGM4006] x 100",
  IES0011: "[(GTE0009 + GTE0013 + OGM5107) / OGM4004] x 100",
  IES0012: "[(GTE0019 + GTE0021 + OGM5124) / OGM4005] x 100",
  IES0013: "[(GTE0007 + GTE0017 + GTE0024 + GTE0026 + GTE0028 + GTE0030 + OGM5107 + OGM5124 + OGM-Z + OGM-W) / (OGM4006 + OGM4003)] x 100",
  IES0014: "[(GTE0007 + GTE0024 + GTE0028 + OGM5107 + OGM-Z) / (OGM4004 + OGM4001)] x 100",
  IES0015: "[(GTE0017 + GTE0026 + GTE0030 + OGM5124 + OGM-W) / (OGM4005 + OGM4002)] x 100",
  IES0016: "[(GTE0009 + GTE0019 + GTE0013 + GTE0021 + GTE0029 + GTE0031 + OGM5107 + OGM5124) / OGM4006] x 100",
  IES0017: "[(GTE0009 + GTE0013 + GTE0029 + OGM5107) / OGM4004] x 100",
  IES0018: "[(GTE0019 + GTE0021 + GTE0031 + OGM5124) / OGM4005] x 100",
  IES1001: "{[(GTE1001 + GTE1001_A) / 2] / [(GTE0003 + GTE0003_A + GTE0004 + GTE0004_A) / 2]} x 1000",
  IES1002: "[(GTE0006 + GTE0006_A + GTE0016 + GTE0016_A) / 2] / [(GTE0003 + GTE0003_A) / 2]",
  IES1003: "{[(GTE0008 + GTE0008_A + GTA0018 + GTA0018_A) / 2] / [(GTE0006 + GTE0006_A + GTA0016 + GTA0016_A) / 2]} x 100",
  IES1004: "{[(GTE0009 + GTE0009_A + GTA0019 + GTA0019_A) / 2] / [(GTE0007 + GTE0007_A + GTA0017 + GTA0017_A) / 2]} x 100",
  IES1005: "[(SUM GTE2119 x 1000 x 1000) / (SUM GTE2112 x 365 x 24 x 60 x 60)] x 100",
  IES2001: "(GTE1004 / GTE1002) x 100",
  IES2002: "(GTE1002 / GTA1211) x 100",
  IES2003: "[(GTE1014 + GTE1013) / GTA1211] x 100",
  IES2004: "[(GTE1014 + GTE1015 + GTE1013) / (GTE1002 + GTE1009)] x 100",
  IES2005: "GTE1016 / GTE1002",
  IES2101: "[(GTE2113 - GTE2114) / GTE2113] x 100",
  IES2102: "[(GTE2115 - GTE2116) / GTE2115] x 100",
  IES2103: "[(GTE2117 - GTE2118) / GTE2117] x 100",
  IES3001: "GTE3002 / GTE1001",
  IES3002: "GTE3004 / GTE3002",
  IES3003: "GTE3002 / GTE3001",
  IES3004: "(GTE3103 / GTE3102) x 100",
  IES3005: "(GTE3105 / GTE3104) x 100",
  IES3006: "(GTE3107 / GTE3106) x 100",
  IFE0001: "[(GTE0003 + GTE0003_A) / 2] / [(GFI2147 + GFI2147_A) / 2]",
};

export const NOMES_ESGOTO_SANITARIO: Record<string, string> = {
  IES0001: "Atendimento da população total com rede coletora de esgoto",
  IES0002: "Atendimento da população urbana com rede coletora de esgoto",
  IES0003: "Atendimento da população rural com rede coletora de esgoto",
  IES0004: "Atendimento dos domicílios totais com rede coletora de esgoto",
  IES0005: "Atendimento dos domicílios urbanos com rede coletora de esgoto",
  IES0006: "Atendimento dos domicílios rurais com rede coletora de esgoto",
  IES0007: "Atendimento dos domicílios totais com coleta e tratamento de esgoto",
  IES0008: "Atendimento dos domicílios urbanos com coleta e tratamento de esgoto",
  IES0009: "Atendimento dos domicílios rurais com coleta e tratamento de esgoto",
  IES0010: "Atendimento dos domicílios totais com coleta e tratamento de esgoto e soluções alternativas",
  IES0011: "Atendimento dos domicílios urbanos com coleta e tratamento de esgoto e soluções alternativas",
  IES0012: "Atendimento dos domicílios rurais com coleta e tratamento de esgoto e soluções alternativas",
  IES0013: "Cobertura total com esgotamento sanitário",
  IES0014: "Cobertura urbana com esgotamento sanitário",
  IES0015: "Cobertura rural com esgotamento sanitário",
  IES0016: "Cobertura domiciliar total com coleta e tratamento de esgoto",
  IES0017: "Cobertura domiciliar urbana com coleta e tratamento de esgoto",
  IES0018: "Cobertura domiciliar rural com coleta e tratamento de esgoto",
  IES1001: "Extensão de rede de esgoto por ligação",
  IES1002: "Densidade de economias de esgoto por ligação",
  IES1003: "Incidência das economias residenciais ativas com coleta de esgoto",
  IES1004: "Incidência das economias residenciais ativas com tratamento de esgoto",
  IES1005: "Utilização da capacidade potencial das unidades de tratamento de esgoto",
  IES2001: "Incidência da coleta de esgoto em economias micromedidas de água",
  IES2002: "Esgoto coletado referido à água consumida",
  IES2003: "Esgoto tratado referido à água consumida",
  IES2004: "Esgoto tratado referido ao esgoto coletado",
  IES2005: "Consumo médio de energia elétrica no serviço de esgotamento sanitário",
  IES2101: "Remoção média de DQO na ETE",
  IES2102: "Remoção média de DBO na ETE",
  IES2103: "Remoção média de coliformes termotolerantes (CT) na ETE",
  IES3001: "Extravasamentos de esgoto reparados por extensão de rede",
  IES3002: "Tempo médio para reparo de extravasamentos de esgoto",
  IES3003: "Extravasamentos de esgoto reparados por reclamação",
  IES3004: "Incidência de análises de DQO com resultado fora do padrão no tratamento de esgoto",
  IES3005: "Incidência de análises de DBO com resultado fora do padrão no tratamento de esgoto",
  IES3006: "Incidência de análises de coliformes termotolerantes (CT) com resultado fora do padrão no tratamento de esgoto",
  IFE0001: "Produtividade do pessoal total no serviço de esgotamento sanitário",
};

export function getNomeEsgoto(codigo: string): string | undefined {
  return NOMES_ESGOTO_SANITARIO[codigo];
}


export type CodigoFormulaEsgoto = keyof typeof FORMULAS_ESGOTO_SANITARIO;

export function getFormulaEsgoto(codigo: string): string | undefined {
  return FORMULAS_ESGOTO_SANITARIO[codigo];
}

export function isCodigoCalculadoEsgoto(codigo: string): boolean {
  return codigo in FORMULAS_ESGOTO_SANITARIO;
}

/** Lista de códigos calculados por fórmula (Esgotamento Sanitário) */
export const CODIGOS_CALCULADOS_ESGOTO = Object.keys(FORMULAS_ESGOTO_SANITARIO);

export function getLabelEsgoto(codigo: string): string {
  const nome = NOMES_ESGOTO_SANITARIO[codigo];
  return nome ? `${codigo} - ${nome}` : codigo;
}
