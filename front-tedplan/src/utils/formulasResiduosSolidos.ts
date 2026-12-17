/**
 * Configuração de fórmulas do Glossário SINISA - Módulo Resíduos Sólidos
 * Fonte: Glossario_Indicadores_SINISA_EIXO_RESIDUOS.pdf
 *
 * CÓDIGO -> FÓRMULA DE CÁLCULO
 * Os códigos nas fórmulas referem-se a valor_indicador
 * da tabela indicador_municipio (convertido de string para número).
 */

export const FORMULAS_RESIDUOS_SOLIDOS: Record<string, string> = {
  IRS0001: "(GTR0201 / DFE0001) x 100",
  IRS0002: "(GTR0202 / DFE0002) x 100",
  IRS0003: "((GTR0201 - GTR0202) / DFE0003) x 100",
  IRS0004: "(GTR0203 / DFE0002) x 100",
  IRS0005: "(GTR0205 / DFE0001) x 100",
  IRS0006: "(GTR0204 / DFE0002) x 100",
  IRS1001: "(SUM GTR1008 / GTR1028) x 100",
  IRS1002: "GTR1028 / GTR1207",
  IRS1003: "[(GTR1104 + GTR1105) / DFE0001] x 1000",
  IRS1004: "(GTR1028 / DFE0001) x (1000 / 365)",
  IRS1005: "(GTR1025 / GTR0201) x (1000 / 365)",
  IRS1006: "(GTR1027 / DFE0002) x (1000 / 365)",
  IRS1007: "(GTR1026 / GTR0205) x 1000",
  IRS1008: "(GTR1029 / GTR0205) x 1000",
  IRS2001: "(SUM GTR3231 / SUM GTR3230) x 100",
  IRS2002: "(SUM GTR1024 / SUM GTR1008) x 100",
  IRS3001: "(GTR1026 / GTR1025) x 100",
  IRS3002: "(SUM GTR1008 / (GTR1028 - GTR1029)) x 100",
  IRS3003: "(SUM GTR1023 / SUM GTR1008) x 100",
  IRS3004: "(SUM GTR1023 / (GTR1028 x (GTR1502 + GTR1503 + GTR1504 + GTR1505))) x 100",
  IRS3005: "(SUM GTR1008 / (GTR1028 x GTR1501)) x 100",
  IRS3006: "(SUM GTR1018 / SUM GTR1023) x 100",
  IRS3007: "(SUM GTR1019 / SUM GTR1023) x 100",
  IRS3008: "(SUM GTR1020 / SUM GTR1023) x 100",
  IRS3009: "(SUM GTR1021 / SUM GTR1023) x 100",
  IRS3010: "(GTR1029 / GTR1028) x 100",
  IFR0001: "(GFI2263 / DFE0002) x 1000",
};

export const NOMES_RESIDUOS_SOLIDOS: Record<string, string> = {
  IRS0001: "Cobertura da população total com coleta de resíduos sólidos domiciliares",
  IRS0002: "Cobertura da população urbana com coleta de resíduos sólidos domiciliares",
  IRS0003: "Cobertura da população rural com coleta de resíduos sólidos domiciliares",
  IRS0004: "Cobertura da população urbana com coleta direta de resíduos sólidos domiciliares",
  IRS0005: "Cobertura da população total com coleta seletiva de resíduos sólidos domiciliares",
  IRS0006: "Cobertura da população urbana com coleta seletiva direta de resíduos sólidos domiciliares",
  IRS1001: "Incidência do transbordo de resíduos sólidos urbanos",
  IRS1002: "Capacidade média utilizada dos veículos motorizados na coleta de resíduos sólidos urbanos",
  IRS1003: "Quantidade média de pontos e locais de entrega voluntária de resíduos recicláveis por mil habitante",
  IRS1004: "Massa média per capita de resíduos sólidos urbanos coletados",
  IRS1005: "Massa média per capita de resíduos sólidos domiciliares coletados",
  IRS1006: "Massa média per capita de resíduos sólidos de limpeza urbana coletados",
  IRS1007: "Massa média per capita de resíduos sólidos domiciliares coletados na coleta seletiva",
  IRS1008: "Massa média per capita de resíduos sólidos domiciliares secos e orgânicos recuperados",
  IRS2001: "Capacidade já utilizada das unidades de aterro sanitário",
  IRS2002: "Geração de rejeitos nos processos de triagem de materiais recicláveis",
  IRS3001: "Desempenho da coleta seletiva",
  IRS3002: "Disposição final inadequada de resíduos sólidos urbanos",
  IRS3003: "Recuperação de resíduos recicláveis secos em unidades de tratamento do tipo triagem",
  IRS3004: "Recuperação de resíduos recicláveis secos em relação à composição gravimétrica",
  IRS3005: "Recuperação de resíduos recicláveis orgânicos em relação à composição gravimétrica",
  IRS3006: "Participação da recuperação de papéis ou papelão nos materiais recicláveis secos recuperados",
  IRS3007: "Participação da recuperação de plásticos nos materiais recicláveis secos recuperados",
  IRS3008: "Participação da recuperação de metais nos materiais recicláveis secos recuperados",
  IRS3009: "Participação da recuperação de vidros nos materiais recicláveis secos recuperados",
  IRS3010: "Recuperação de resíduos recicláveis secos e orgânicos em relação à quantidade total coletada",
  IFR0001: "Produtividade de pessoal do serviço de limpeza urbana",
};

export function getNomeResiduos(codigo: string): string | undefined {
  return NOMES_RESIDUOS_SOLIDOS[codigo];
}


export type CodigoFormulaResiduos = keyof typeof FORMULAS_RESIDUOS_SOLIDOS;

export function getFormulaResiduos(codigo: string): string | undefined {
  return FORMULAS_RESIDUOS_SOLIDOS[codigo];
}

export function isCodigoCalculadoResiduos(codigo: string): boolean {
  return codigo in FORMULAS_RESIDUOS_SOLIDOS;
}

/** Lista de códigos calculados por fórmula (Resíduos Sólidos) */
export const CODIGOS_CALCULADOS_RESIDUOS = Object.keys(FORMULAS_RESIDUOS_SOLIDOS);

export function getLabelResiduos(codigo: string): string {
  const nome = NOMES_RESIDUOS_SOLIDOS[codigo];
  return nome ? `${codigo} - ${nome}` : codigo;
}
