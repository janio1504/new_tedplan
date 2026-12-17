import {
  getOpcoesSelectPorPrestador,
  isCampoHabilitadoPorDependencia,
  isCampoHabilitadoPorNaturezaMap,
  valorAtendeEsperado,
} from "./indicadoresCondicionais";
import type { RegraDependenciaCampo, RegraSelectPrestador } from "./indicadoresCondicionais";

const ANO = "2025";

function form(values: Record<string, string>) {
  const out: Record<string, unknown> = {};
  for (const [codigo, valor] of Object.entries(values)) {
    out[`${codigo}_${ANO}`] = valor;
  }
  return out;
}

describe("indicadoresCondicionais — valorAtendeEsperado", () => {
  it("reconhece Sim em variações de caixa e abreviação", () => {
    expect(valorAtendeEsperado("Sim", "Sim")).toBe(true);
    expect(valorAtendeEsperado("SIM", "Sim")).toBe(true);
    expect(valorAtendeEsperado("s", "Sim")).toBe(true);
  });

  it("reconhece Não com e sem acento", () => {
    expect(valorAtendeEsperado("Não", "Não")).toBe(true);
    expect(valorAtendeEsperado("NAO", "Não")).toBe(true);
    expect(valorAtendeEsperado("nao", "Não")).toBe(true);
  });

  it("aceita correspondência parcial para Outro (especifique)", () => {
    expect(
      valorAtendeEsperado(
        "Outro (especifique).",
        "Outro (especifique)"
      )
    ).toBe(true);
    expect(
      valorAtendeEsperado(
        "Outra situação (especificar).",
        "Outra situação"
      )
    ).toBe(true);
  });
});

describe("indicadoresCondicionais — isCampoHabilitadoPorDependencia", () => {
  const regras: Record<string, RegraDependenciaCampo> = {
    GFI1010: { controle: "GFI1009", valorEsperado: "Sim" },
    GFI1016: { controle: "GFI1009", valorEsperado: "Não" },
  };

  it("habilita GFI1010 quando GFI1009 é Sim", () => {
    const valores = form({ GFI1009: "Sim" });
    expect(
      isCampoHabilitadoPorDependencia("GFI1010", regras, valores, ANO, true)
    ).toBe(true);
  });

  it("desabilita GFI1010 quando GFI1009 é Não", () => {
    const valores = form({ GFI1009: "Não" });
    expect(
      isCampoHabilitadoPorDependencia("GFI1010", regras, valores, ANO, true)
    ).toBe(false);
  });

  it("habilita GFI1016 apenas quando GFI1009 é Não", () => {
    expect(
      isCampoHabilitadoPorDependencia(
        "GFI1016",
        regras,
        form({ GFI1009: "Não" }),
        ANO,
        true
      )
    ).toBe(true);
    expect(
      isCampoHabilitadoPorDependencia(
        "GFI1016",
        regras,
        form({ GFI1009: "Sim" }),
        ANO,
        true
      )
    ).toBe(false);
  });

  it("retorna null para campo sem regra", () => {
    expect(
      isCampoHabilitadoPorDependencia("GFI9999", regras, form({}), ANO, true)
    ).toBeNull();
  });
});

describe("indicadoresCondicionais — isCampoHabilitadoPorNaturezaMap", () => {
  const campos = {
    CAD2005: ["Autarquia", "Empresa pública", "Empresa privada"],
  };

  it("habilita CAD2005 para natureza permitida", () => {
    expect(
      isCampoHabilitadoPorNaturezaMap(
        "CAD2005",
        campos,
        { ps_natureza_juridica: "Autarquia" },
        true
      )
    ).toBe(true);
  });

  it("desabilita CAD2005 para Município", () => {
    expect(
      isCampoHabilitadoPorNaturezaMap(
        "CAD2005",
        campos,
        { ps_natureza_juridica: "Município" },
        true
      )
    ).toBe(false);
  });
});

describe("indicadoresCondicionais — getOpcoesSelectPorPrestador", () => {
  const regras: Record<string, RegraSelectPrestador[]> = {
    CAD2001: [
      {
        tedpMode: "exact",
        tedp: "Local",
        ogm: ["Município", "Autarquia"],
        opcoes: [
          { value: "Sem Atendimento", descricao: "Sem Atendimento" },
          { value: "Somente Sede", descricao: "Somente Sede" },
        ],
      },
      {
        tedpMode: "exact",
        tedp: "Regional",
        ogm: ["Autarquia"],
        opcoes: [{ value: "Opção Regional", descricao: "Opção Regional" }],
      },
    ],
  };

  it("retorna opções para Local + Município", () => {
    const opcoes = getOpcoesSelectPorPrestador("CAD2001", regras, {
      ps_abrangencia: "Local",
      ps_natureza_juridica: "Município",
    });
    expect(opcoes).toHaveLength(2);
    expect(opcoes?.[0].value).toBe("Sem Atendimento");
  });

  it("retorna opções distintas para Regional + Autarquia", () => {
    const opcoes = getOpcoesSelectPorPrestador("CAD2001", regras, {
      ps_abrangencia: "Regional",
      ps_natureza_juridica: "Autarquia",
    });
    expect(opcoes?.[0].value).toBe("Opção Regional");
  });

  it("retorna null quando combinação TEDP/OGM não existe", () => {
    expect(
      getOpcoesSelectPorPrestador("CAD2001", regras, {
        ps_abrangencia: "Local",
        ps_natureza_juridica: "Empresa privada",
      })
    ).toBeNull();
  });
});
