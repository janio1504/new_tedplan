// Regras do eixo Resíduos — editar aqui quando a planilha Condicionais mudar.

import { RegraDependenciaCampo, RegraSelectPrestador } from "../indicadoresCondicionais";

export const CONFIGURACOES_SOMA_RESIDUOS: Record<string, string[]> = {
  GTR3120: ["GTR3112", "GTR3113", "GTR3114", "GTR3115", "GTR3116", "GTR3117", "GTR3118", "GTR3119"],
  GTR3137: ["GTR3132", "GTR3133", "GTR3134", "GTR3135", "GTR3136"],
  GTR3222: ["GTR3213", "GTR3216", "GTR3217", "GTR3218", "GTR3219"],
  GTR3223: ["GTR3222", "GTR3220", "GTR3221"],
};

export const DEPENDENCIAS_CAMPOS_RESIDUOS: Record<string, RegraDependenciaCampo> = {
  GTR1403A: { controle: "GTR1403", valorEsperado: "Outro (especifique)" },
  GTR1501: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1502: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1503: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1504: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1505: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1506: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR1507: { controle: "GTR1500", valorEsperado: "Sim" },
  GTR2005: { controle: "GTR2004", valorEsperado: "Sim" },
  GTR2007: { controle: "GTR2006", valorEsperado: "Sim" },
  GTR3008A: { controle: "GTR3008", valorEsperado: "Outro (especifique)" },
  GTR3109A: { controle: "GTR3109", valorEsperado: "Outro (especifique)" },
  GTR3132: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3133: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3134: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3135: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3136: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3137: { controle: "GTR3131", valorEsperado: "Sim" },
  GTR3161: { controle: "GTR3160", valorEsperado: "Sim" },
  GTR3162: { controle: "GTR3160", valorEsperado: "Sim" },
  GTR3210A: { controle: "GTR3210", valorEsperado: "Outro (especifique)" },
};

