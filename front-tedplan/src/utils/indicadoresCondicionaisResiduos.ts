import {
  CONFIGURACOES_SOMA_RESIDUOS,
  DEPENDENCIAS_CAMPOS_RESIDUOS,
} from "./condicionais/regras-residuos";
import { ConfigCondicionalEixo } from "./indicadorCampoCondicional";

export { CONFIGURACOES_SOMA_RESIDUOS, DEPENDENCIAS_CAMPOS_RESIDUOS };

export const CONFIG_CONDICIONAL_RESIDUOS: ConfigCondicionalEixo = {
  somas: CONFIGURACOES_SOMA_RESIDUOS,
  dependencias: DEPENDENCIAS_CAMPOS_RESIDUOS,
};
