import {
  CONFIGURACOES_SOMA_DRENAGEM,
  DEPENDENCIAS_CAMPOS_DRENAGEM,
} from "./condicionais/regras-drenagem";
import { ConfigCondicionalEixo } from "./indicadorCampoCondicional";

export { CONFIGURACOES_SOMA_DRENAGEM, DEPENDENCIAS_CAMPOS_DRENAGEM };

export const CONFIG_CONDICIONAL_DRENAGEM: ConfigCondicionalEixo = {
  somas: CONFIGURACOES_SOMA_DRENAGEM,
  dependencias: DEPENDENCIAS_CAMPOS_DRENAGEM,
};
