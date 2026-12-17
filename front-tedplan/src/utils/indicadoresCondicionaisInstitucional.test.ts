import { isCampoHabilitadoEixo } from "./indicadorCampoCondicional";
import {
  CONFIG_CONDICIONAL_INSTITUCIONAL,
  CONFIGURACOES_SOMA_INSTITUCIONAL,
  DEPENDENCIAS_CAMPOS_INSTITUCIONAL,
} from "./indicadoresCondicionaisInstitucional";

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
    CONFIG_CONDICIONAL_INSTITUCIONAL,
    valores,
    ANO,
    enable
  );
}

describe("regras-institucional — integridade da configuração", () => {
  it("CONFIG_CONDICIONAL_INSTITUCIONAL referencia dependências e somas das regras", () => {
    expect(CONFIG_CONDICIONAL_INSTITUCIONAL.dependencias).toBe(
      DEPENDENCIAS_CAMPOS_INSTITUCIONAL
    );
    expect(CONFIG_CONDICIONAL_INSTITUCIONAL.somas).toBe(CONFIGURACOES_SOMA_INSTITUCIONAL);
  });

  it("cada dependência possui controle e valor esperado", () => {
    for (const [codigo, regra] of Object.entries(DEPENDENCIAS_CAMPOS_INSTITUCIONAL)) {
      expect(regra.controle).toBeTruthy();
      expect(regra.valorEsperado).toBeTruthy();
      expect(regra.controle).not.toBe(codigo);
    }
  });

  it("cada somatória possui ao menos dois campos de origem", () => {
    for (const origens of Object.values(CONFIGURACOES_SOMA_INSTITUCIONAL)) {
      expect(origens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("OGM4204 soma OGM4201–OGM4203 controlados por OGM4200", () => {
    expect(CONFIGURACOES_SOMA_INSTITUCIONAL.OGM4204).toEqual([
      "OGM4201",
      "OGM4202",
      "OGM4203",
    ]);
    for (const codigo of ["OGM4201", "OGM4202", "OGM4203"]) {
      expect(DEPENDENCIAS_CAMPOS_INSTITUCIONAL[codigo]).toEqual({
        controle: "OGM4200",
        valorEsperado: "Sim",
      });
    }
  });

  it("bloco OGM1001 controla OGM1002–OGM1009", () => {
    expect(DEPENDENCIAS_CAMPOS_INSTITUCIONAL.OGM1005).toEqual({
      controle: "OGM1001",
      valorEsperado: "Sim",
    });
    expect(DEPENDENCIAS_CAMPOS_INSTITUCIONAL.OGM1009).toEqual({
      controle: "OGM1001",
      valorEsperado: "Sim",
    });
  });
});

describe("isCampoHabilitadoEixo — Institucional", () => {
  it("habilita OGM4201–OGM4203 quando OGM4200 é Sim", () => {
    const valores = form({ OGM4200: "Sim" });
    for (const codigo of ["OGM4201", "OGM4202", "OGM4203"]) {
      expect(isCampoHabilitado(codigo, valores)).toBe(true);
    }
    expect(isCampoHabilitado("OGM4201", form({ OGM4200: "Não" }))).toBe(false);
  });

  it("habilita OGM1003–OGM1005 quando OGM1001 é Sim", () => {
    const valores = form({ OGM1001: "Sim" });
    expect(isCampoHabilitado("OGM1003", valores)).toBe(true);
    expect(isCampoHabilitado("OGM1005", valores)).toBe(true);
    expect(isCampoHabilitado("OGM1003", form({ OGM1001: "Não" }))).toBe(false);
  });

  it("OGM3005 depende de OGM3004; OGM3005A depende só do valor de OGM3005", () => {
    expect(isCampoHabilitado("OGM3005", form({ OGM3004: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("OGM3005", form({ OGM3004: "Não" }))).toBe(false);
    expect(
      isCampoHabilitado("OGM3005A", form({ OGM3005: "Outro (especifique)" }))
    ).toBe(true);
    expect(
      isCampoHabilitado("OGM3005A", form({ OGM3005: "Opção padrão" }))
    ).toBe(false);
  });

  it("OGM3022 depende de OGM3013; OGM3022A depende só do valor de OGM3022", () => {
    expect(isCampoHabilitado("OGM3022", form({ OGM3013: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("OGM3022", form({ OGM3013: "Não" }))).toBe(false);
    expect(
      isCampoHabilitado("OGM3022A", form({ OGM3022: "Outro (especifique)" }))
    ).toBe(true);
    expect(
      isCampoHabilitado("OGM3022A", form({ OGM3022: "Sim" }))
    ).toBe(false);
  });

  it("habilita OGM4301 quando OGM4300 é Sim", () => {
    expect(isCampoHabilitado("OGM4301", form({ OGM4300: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("OGM4301", form({ OGM4300: "Não" }))).toBe(false);
  });
});
