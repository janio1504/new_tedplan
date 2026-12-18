/**
 * Regras condicionais do eixo Água (planilha SIMISAB).
 * Ao mudar a planilha, edite src/utils/condicionais/regras-agua.ts
 */

import {
  getOpcoesSelectPorPrestador,
  isCampoHabilitadoPorDependencia,
  isCampoHabilitadoPorNaturezaMap,
  OpcaoSelect,
  PrestadorCondicional,
} from "./indicadoresCondicionais";
import { ConfigCondicionalEixo } from "./indicadorCampoCondicional";
import {
  CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA,
  CONFIGURACOES_SOMA_AGUA,
  DEPENDENCIAS_CAMPOS_AGUA,
  SELECT_REGRAS_PRESTADOR_AGUA,
} from "./condicionais/regras-agua";

export {
  CONFIGURACOES_SOMA_AGUA,
  DEPENDENCIAS_CAMPOS_AGUA,
  CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA,
  SELECT_REGRAS_PRESTADOR_AGUA,
};

export const CONFIG_CONDICIONAL_AGUA: ConfigCondicionalEixo = {
  somas: CONFIGURACOES_SOMA_AGUA,
  dependencias: DEPENDENCIAS_CAMPOS_AGUA,
  camposAtivosPorNatureza: CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA,
  selectRegrasPrestador: SELECT_REGRAS_PRESTADOR_AGUA,
};

/** Opções fixas da planilha para volume de tarifa mínima */
export const OPCOES_VOLUME_TARIFA_MINIMA: OpcaoSelect[] = [
  { value: "Até 5m³", descricao: "Até 5m³" },
  { value: "Até 10m³", descricao: "Até 10m³" },
  { value: "Até 15m³", descricao: "Até 15m³" },
  { value: "Outro (especifique)", descricao: "Outro (especifique)" },
];

export const CAMPOS_COM_OPCOES_VOLUME_TARIFA = ["GFI1010", "GFI1013", "GFI1016"];

export function isCampoHabilitadoAgua(
  codigoIndicador: string,
  valoresForm: Record<string, unknown>,
  anoSelected: string,
  tipoCampoEnable: boolean,
  prestador?: PrestadorCondicional | null
): boolean {
  const porNatureza = isCampoHabilitadoPorNaturezaMap(
    codigoIndicador,
    CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA,
    prestador,
    tipoCampoEnable
  );
  if (porNatureza !== null) return porNatureza;

  const porDependencia = isCampoHabilitadoPorDependencia(
    codigoIndicador,
    DEPENDENCIAS_CAMPOS_AGUA,
    valoresForm,
    anoSelected,
    tipoCampoEnable
  );
  if (porDependencia !== null) return porDependencia;

  return tipoCampoEnable;
}

export function getOpcoesSelectPersonalizadasAgua(
  codigoIndicador: string,
  prestadores?: PrestadorCondicional[] | null
): OpcaoSelect[] | null {
  const prestador = prestadores?.length ? prestadores[0] : null;
  return getOpcoesSelectPorPrestador(
    codigoIndicador,
    SELECT_REGRAS_PRESTADOR_AGUA,
    prestador
  );
}
