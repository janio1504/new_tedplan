import { isCampoHabilitadoEixo } from "./indicadorCampoCondicional";
import {
  CONFIG_CONDICIONAL_RESIDUOS,
  CONFIGURACOES_SOMA_RESIDUOS,
  DEPENDENCIAS_CAMPOS_RESIDUOS,
} from "./indicadoresCondicionaisResiduos";

const ANO = "2025";

function form(values: Record<string, string>) {
  const out: Record<string, unknown> = {};
  for (const [codigo, valor] of Object.entries(values)) {
    out[`${codigo}_${ANO}`] = valor;
  }
  return out;
}

function isCampoHabilitado(codigo: string, valores: Record<string, unknown>, enable = true) {
  return isCampoHabilitadoEixo(
    codigo,
    CONFIG_CONDICIONAL_RESIDUOS,
    valores,
    ANO,
    enable
  );
}

describe("regras-residuos — integridade da configuração", () => {
  it("CONFIG_CONDICIONAL_RESIDUOS referencia dependências e somas das regras", () => {
    expect(CONFIG_CONDICIONAL_RESIDUOS.dependencias).toBe(DEPENDENCIAS_CAMPOS_RESIDUOS);
    expect(CONFIG_CONDICIONAL_RESIDUOS.somas).toBe(CONFIGURACOES_SOMA_RESIDUOS);
  });

  it("cada dependência possui controle e valor esperado", () => {
    for (const [codigo, regra] of Object.entries(DEPENDENCIAS_CAMPOS_RESIDUOS)) {
      expect(regra.controle).toBeTruthy();
      expect(regra.valorEsperado).toBeTruthy();
      expect(regra.controle).not.toBe(codigo);
    }
  });

  it("cada somatória possui ao menos dois campos de origem", () => {
    for (const origens of Object.values(CONFIGURACOES_SOMA_RESIDUOS)) {
      expect(origens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("bloco GTR1500 controla GTR1501–GTR1507", () => {
    for (const codigo of ["GTR1501", "GTR1504", "GTR1507"]) {
      expect(DEPENDENCIAS_CAMPOS_RESIDUOS[codigo]).toEqual({
        controle: "GTR1500",
        valorEsperado: "Sim",
      });
    }
  });

  it("GTR3137 soma GTR3132–GTR3136 quando GTR3131 é Sim", () => {
    expect(CONFIGURACOES_SOMA_RESIDUOS.GTR3137).toEqual([
      "GTR3132",
      "GTR3133",
      "GTR3134",
      "GTR3135",
      "GTR3136",
    ]);
    for (const codigo of ["GTR3132", "GTR3137"]) {
      expect(DEPENDENCIAS_CAMPOS_RESIDUOS[codigo]).toEqual({
        controle: "GTR3131",
        valorEsperado: "Sim",
      });
    }
  });
});

describe("isCampoHabilitadoEixo — Resíduos", () => {
  it("habilita GTR1503 quando GTR1500 é Sim", () => {
    expect(isCampoHabilitado("GTR1503", form({ GTR1500: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("GTR1503", form({ GTR1500: "Não" }))).toBe(false);
  });

  it("habilita GTR2005 quando GTR2004 é Sim", () => {
    expect(isCampoHabilitado("GTR2005", form({ GTR2004: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("GTR2005", form({ GTR2004: "Não" }))).toBe(false);
  });

  it("habilita GTR3134–GTR3136 quando GTR3131 é Sim", () => {
    const valores = form({ GTR3131: "Sim" });
    expect(isCampoHabilitado("GTR3134", valores)).toBe(true);
    expect(isCampoHabilitado("GTR3136", valores)).toBe(true);
    expect(isCampoHabilitado("GTR3134", form({ GTR3131: "Não" }))).toBe(false);
  });

  it("habilita GTR3210A com Outro em GTR3210", () => {
    expect(
      isCampoHabilitado("GTR3210A", form({ GTR3210: "Outro (especifique)" }))
    ).toBe(true);
    expect(isCampoHabilitado("GTR3210A", form({ GTR3210: "Sim" }))).toBe(false);
  });

  it("habilita GTR1403A com Outro em GTR1403", () => {
    expect(
      isCampoHabilitado("GTR1403A", form({ GTR1403: "Outro (especifique)" }))
    ).toBe(true);
  });
});
