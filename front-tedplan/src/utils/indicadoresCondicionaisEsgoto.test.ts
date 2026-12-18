import { getOpcoesSelectPorPrestador } from "./indicadoresCondicionais";
import { isCampoHabilitadoEixo } from "./indicadorCampoCondicional";
import {
  CONFIG_CONDICIONAL_ESGOTO,
  CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_ESGOTO,
  CONFIGURACOES_SOMA_ESGOTO,
  DEPENDENCIAS_CAMPOS_ESGOTO,
  SELECT_REGRAS_PRESTADOR_ESGOTO,
} from "./indicadoresCondicionaisEsgoto";

const ANO = "2025";

function form(values: Record<string, string>) {
  const out: Record<string, unknown> = {};
  for (const [codigo, valor] of Object.entries(values)) {
    out[`${codigo}_${ANO}`] = valor;
  }
  return out;
}

function isCampoHabilitado(
  codigo: string,
  valores: Record<string, unknown>,
  tipoCampoEnable = true,
  prestador?: { ps_abrangencia?: string; ps_natureza_juridica?: string }
) {
  return isCampoHabilitadoEixo(
    codigo,
    CONFIG_CONDICIONAL_ESGOTO,
    valores,
    ANO,
    tipoCampoEnable,
    prestador
  );
}

describe("regras-esgoto — integridade da configuração", () => {
  it("CONFIG_CONDICIONAL_ESGOTO referencia os mesmos objetos das regras", () => {
    expect(CONFIG_CONDICIONAL_ESGOTO.dependencias).toBe(DEPENDENCIAS_CAMPOS_ESGOTO);
    expect(CONFIG_CONDICIONAL_ESGOTO.somas).toBe(CONFIGURACOES_SOMA_ESGOTO);
    expect(CONFIG_CONDICIONAL_ESGOTO.camposAtivosPorNatureza).toBe(
      CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_ESGOTO
    );
    expect(CONFIG_CONDICIONAL_ESGOTO.selectRegrasPrestador).toBe(
      SELECT_REGRAS_PRESTADOR_ESGOTO
    );
  });

  it("cada dependência possui controle e valor esperado distinto do próprio código", () => {
    for (const [codigo, regra] of Object.entries(DEPENDENCIAS_CAMPOS_ESGOTO)) {
      expect(regra.controle).toBeTruthy();
      expect(regra.valorEsperado).toBeTruthy();
      expect(regra.controle).not.toBe(codigo);
    }
  });

  it("cada somatória possui ao menos dois campos de origem", () => {
    for (const origens of Object.values(CONFIGURACOES_SOMA_ESGOTO)) {
      expect(origens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("inclui cadeia tarifa mínima (GFI1108 → GFI1109 → GFI1109A)", () => {
    expect(DEPENDENCIAS_CAMPOS_ESGOTO.GFI1109).toEqual({
      controle: "GFI1108",
      valorEsperado: "Sim",
    });
    expect(DEPENDENCIAS_CAMPOS_ESGOTO.GFI1109A).toEqual({
      controle: "GFI1109",
      valorEsperado: "Outro (especifique)",
    });
  });

  it("CAD2105 e CAD2106 usam naturezas jurídicas indiretas", () => {
    expect(CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_ESGOTO.CAD2105).toContain("Autarquia");
    expect(CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_ESGOTO.CAD2106).not.toContain("Município");
  });

  it("GFI2120 agrega campos da hierarquia financeira", () => {
    expect(CONFIGURACOES_SOMA_ESGOTO.GFI2120).toEqual(
      expect.arrayContaining(["GFI2108", "GFI2119"])
    );
  });
});

describe("isCampoHabilitadoEixo — Esgoto", () => {
  const prestadorAutarquia = {
    ps_abrangencia: "Local",
    ps_natureza_juridica: "Autarquia",
  };

  it("habilita CAD2105 para Autarquia e não para Município", () => {
    expect(isCampoHabilitado("CAD2105", form({}), true, prestadorAutarquia)).toBe(true);
    expect(
      isCampoHabilitado("CAD2105", form({}), true, {
        ps_natureza_juridica: "Município",
      })
    ).toBe(false);
  });

  it("habilita GFI1109 somente quando GFI1108 é Sim", () => {
    expect(isCampoHabilitado("GFI1109", form({ GFI1108: "Sim" }))).toBe(true);
    expect(isCampoHabilitado("GFI1109", form({ GFI1108: "Não" }))).toBe(false);
  });

  it("habilita GFI1109A somente com Outro em GFI1109", () => {
    expect(
      isCampoHabilitado("GFI1109A", form({ GFI1108: "Sim", GFI1109: "Outro (especifique)" }))
    ).toBe(true);
    expect(
      isCampoHabilitado("GFI1109A", form({ GFI1108: "Sim", GFI1109: "Até 10m³" }))
    ).toBe(false);
  });

  it("habilita CAD2102A com Outra situação no CAD2102", () => {
    expect(
      isCampoHabilitado(
        "CAD2102A",
        form({ CAD2102: "Outra situação (especificar)." }),
        true,
        prestadorAutarquia
      )
    ).toBe(true);
    expect(
      isCampoHabilitado(
        "CAD2102A",
        form({
          CAD2102:
            "Prestação direta por entidade da administração pública indireta.",
        }),
        true,
        prestadorAutarquia
      )
    ).toBe(false);
  });

  it("respeita tipoCampo.enable=false", () => {
    expect(isCampoHabilitado("GFI1109", form({ GFI1108: "Sim" }), false)).toBe(false);
  });
});

describe("SELECT_REGRAS_PRESTADOR_ESGOTO", () => {
  it("retorna opções CAD2101 para Local + Município", () => {
    const opcoes = getOpcoesSelectPorPrestador("CAD2101", SELECT_REGRAS_PRESTADOR_ESGOTO, {
      ps_abrangencia: "Local",
      ps_natureza_juridica: "Município",
    });
    expect(opcoes?.map((o) => o.value)).toEqual(
      expect.arrayContaining(["Sem Atendimento", "Somente Sede"])
    );
  });

  it("retorna opção única CAD2102 para Local + Município", () => {
    const opcoes = getOpcoesSelectPorPrestador("CAD2102", SELECT_REGRAS_PRESTADOR_ESGOTO, {
      ps_abrangencia: "Local",
      ps_natureza_juridica: "Município",
    });
    expect(opcoes).toHaveLength(1);
    expect(opcoes?.[0].value).toContain("administração pública direta");
  });

  it("retorna Inexistente em CAD2104 para Local + Autarquia", () => {
    const opcoes = getOpcoesSelectPorPrestador("CAD2104", SELECT_REGRAS_PRESTADOR_ESGOTO, {
      ps_abrangencia: "Local",
      ps_natureza_juridica: "Autarquia",
    });
    expect(opcoes?.map((o) => o.value)).toContain("Inexistente");
  });
});
