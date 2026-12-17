import {
  CONFIGURACOES_SOMA_INSTITUCIONAL,
  DEPENDENCIAS_CAMPOS_INSTITUCIONAL,
} from "./condicionais/regras-institucional";
import { ConfigCondicionalEixo } from "./indicadorCampoCondicional";

export {
  CONFIGURACOES_SOMA_INSTITUCIONAL,
  DEPENDENCIAS_CAMPOS_INSTITUCIONAL,
};

export const CONFIG_CONDICIONAL_INSTITUCIONAL: ConfigCondicionalEixo = {
  somas: CONFIGURACOES_SOMA_INSTITUCIONAL,
  dependencias: DEPENDENCIAS_CAMPOS_INSTITUCIONAL,
};
