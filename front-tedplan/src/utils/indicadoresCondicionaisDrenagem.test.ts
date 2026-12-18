import { isCampoHabilitadoEixo } from "./indicadorCampoCondicional";
import {
  CONFIG_CONDICIONAL_DRENAGEM,
  CONFIGURACOES_SOMA_DRENAGEM,
  DEPENDENCIAS_CAMPOS_DRENAGEM,
} from "./indicadoresCondicionaisDrenagem";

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
    CONFIG_CONDICIONAL_DRENAGEM,
    valores,
    ANO,
    enable
  );
}

describe("regras-drenagem — integridade da configuração", () => {
  it("CONFIG_CONDICIONAL_DRENAGEM referencia dependências e somas das regras", () => {
    expect(CONFIG_CONDICIONAL_DRENAGEM.dependencias).toBe(DEPENDENCIAS_CAMPOS_DRENAGEM);
    expect(CONFIG_CONDICIONAL_DRENAGEM.somas).toBe(CONFIGURACOES_SOMA_DRENAGEM);
    expect(CONFIG_CONDICIONAL_DRENAGEM.camposAtivosPorNatureza).toBeUndefined();
    expect(CONFIG_CONDICIONAL_DRENAGEM.selectRegrasPrestador).toBeUndefined();
  });

  it("cada dependência possui controle e valor esperado", () => {
    for (const [codigo, regra] of Object.entries(DEPENDENCIAS_CAMPOS_DRENAGEM)) {
      expect(regra.controle).toBeTruthy();
      expect(regra.valorEsperado).toBeTruthy();
      expect(regra.controle).not.toBe(codigo);
    }
  });

  it("cada somatória possui ao menos dois campos de origem", () => {
    for (const origens of Object.values(CONFIGURACOES_SOMA_DRENAGEM)) {
      expect(origens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("possui bloco GAP0401 → GAP0402–GAP0407", () => {
    for (const codigo of ["GAP0402", "GAP0403", "GAP0407"]) {
      expect(DEPENDENCIAS_CAMPOS_DRENAGEM[codigo]).toEqual({
        controle: "GAP0401",
        valorEsperado: "Sim",
      });
    }
  });

  it("GFI2317 soma GFI2305, GFI2315 e GFI2316", () => {
    expect(CONFIGURACOES_SOMA_DRENAGEM.GFI2317).toEqual([
      "GFI2305",
      "GFI2315",
      "GFI2316",
    ]);
  });
});

describe("isCampoHabilitadoEixo — Drenagem", () => {
  it("habilita GAP0402–GAP0407 quando GAP0401 é Sim", () => {
    const valores = form({ GAP0401: "Sim" });
    for (const codigo of ["GAP0402", "GAP0404", "GAP0407"]) {
      expect(isCampoHabilitado(codigo, valores)).toBe(true);
    }
    expect(isCampoHabilitado("GAP0403", form({ GAP0401: "Não" }))).toBe(false);
  });

  it("habilita GAP0202 e GAP0203 quando GAP0201 é Combinado", () => {
    const combinado = form({ GAP0201: "Combinado" });
    expect(isCampoHabilitado("GAP0202", combinado)).toBe(true);
    expect(isCampoHabilitado("GAP0203", combinado)).toBe(true);
    expect(isCampoHabilitado("GAP0202", form({ GAP0201: "Separado" }))).toBe(false);
  });

  it("habilita GAP0502–GAP0513 quando GAP0501 é Sim", () => {
    const valores = form({ GAP0501: "Sim" });
    expect(isCampoHabilitado("GAP0507", valores)).toBe(true);
    expect(isCampoHabilitado("GAP0513", valores)).toBe(true);
    expect(isCampoHabilitado("GAP0507", form({ GAP0501: "Não" }))).toBe(false);
  });

  it("cadeia GAP2104 → GAP2105 → GAP2106", () => {
    expect(
      isCampoHabilitado(
        "GAP2106",
        form({ GAP2104: "Sim", GAP2105: "Sim" })
      )
    ).toBe(true);
    expect(
      isCampoHabilitado("GAP2106", form({ GAP2104: "Sim", GAP2105: "Não" }))
    ).toBe(false);
    expect(isCampoHabilitado("GAP2105", form({ GAP2104: "Não" }))).toBe(false);
  });

  it("habilita GAP0101A com Outro em GAP0101", () => {
    expect(
      isCampoHabilitado("GAP0101A", form({ GAP0101: "Outro (especifique)" }))
    ).toBe(true);
    expect(isCampoHabilitado("GAP0101A", form({ GAP0101: "Sim" }))).toBe(false);
  });
});
