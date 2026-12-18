import {
  CONFIG_CONDICIONAL_AGUA,
  DEPENDENCIAS_CAMPOS_AGUA,
  CONFIGURACOES_SOMA_AGUA,
  CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA,
  SELECT_REGRAS_PRESTADOR_AGUA,
  getOpcoesSelectPersonalizadasAgua,
  isCampoHabilitadoAgua,
} from "./indicadoresCondicionaisAgua";

const ANO = "2025";

function form(values: Record<string, string>) {
  const out: Record<string, unknown> = {};
  for (const [codigo, valor] of Object.entries(values)) {
    out[`${codigo}_${ANO}`] = valor;
  }
  return out;
}

describe("regras-agua — integridade da configuração", () => {
  it("CONFIG_CONDICIONAL_AGUA referencia os mesmos objetos das regras", () => {
    expect(CONFIG_CONDICIONAL_AGUA.dependencias).toBe(DEPENDENCIAS_CAMPOS_AGUA);
    expect(CONFIG_CONDICIONAL_AGUA.somas).toBe(CONFIGURACOES_SOMA_AGUA);
    expect(CONFIG_CONDICIONAL_AGUA.camposAtivosPorNatureza).toBe(
      CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA
    );
    expect(CONFIG_CONDICIONAL_AGUA.selectRegrasPrestador).toBe(
      SELECT_REGRAS_PRESTADOR_AGUA
    );
  });

  it("cada dependência possui controle e valor esperado", () => {
    for (const [codigo, regra] of Object.entries(DEPENDENCIAS_CAMPOS_AGUA)) {
      expect(regra.controle).toBeTruthy();
      expect(regra.valorEsperado).toBeTruthy();
      expect(regra.controle).not.toBe(codigo);
    }
  });

  it("cada somatória possui ao menos dois campos de origem", () => {
    for (const origens of Object.values(CONFIGURACOES_SOMA_AGUA)) {
      expect(origens.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("inclui cadeia tarifa mínima da planilha (GFI1008 → GFI1009 → GFI1010)", () => {
    expect(DEPENDENCIAS_CAMPOS_AGUA.GFI1009).toEqual({
      controle: "GFI1008",
      valorEsperado: "Sim",
    });
    expect(DEPENDENCIAS_CAMPOS_AGUA.GFI1010).toEqual({
      controle: "GFI1009",
      valorEsperado: "Sim",
    });
    expect(DEPENDENCIAS_CAMPOS_AGUA.GFI1016).toEqual({
      controle: "GFI1009",
      valorEsperado: "Não",
    });
  });

  it("CAD2005 e CAD2006 usam lista de naturezas jurídicas", () => {
    expect(CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA.CAD2005).toContain("Autarquia");
    expect(CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA.CAD2006).toContain(
      "Associação privada"
    );
  });
});

describe("isCampoHabilitadoAgua — cenários da planilha", () => {
  const prestadorAutarquia = {
    ps_abrangencia: "Local",
    ps_natureza_juridica: "Autarquia",
  };

  const prestadorMunicipio = {
    ps_abrangencia: "Local",
    ps_natureza_juridica: "Município",
  };

  it("habilita CAD2005 para Autarquia e não para Município", () => {
    expect(
      isCampoHabilitadoAgua("CAD2005", form({}), ANO, true, prestadorAutarquia)
    ).toBe(true);
    expect(
      isCampoHabilitadoAgua("CAD2005", form({}), ANO, true, prestadorMunicipio)
    ).toBe(false);
  });

  it("habilita CAD2002A somente com Outra situação no CAD2002", () => {
    const habilitado = isCampoHabilitadoAgua(
      "CAD2002A",
      form({ CAD2002: "Outra situação (especificar)." }),
      ANO,
      true,
      prestadorAutarquia
    );
    const desabilitado = isCampoHabilitadoAgua(
      "CAD2002A",
      form({ CAD2002: "Prestação direta por entidade da administração pública indireta." }),
      ANO,
      true,
      prestadorAutarquia
    );
    expect(habilitado).toBe(true);
    expect(desabilitado).toBe(false);
  });

  it("desabilita GFI1010 quando GFI1009 não é Sim", () => {
    expect(
      isCampoHabilitadoAgua(
        "GFI1010",
        form({ GFI1008: "Sim", GFI1009: "Não" }),
        ANO,
        true
      )
    ).toBe(false);
    expect(
      isCampoHabilitadoAgua(
        "GFI1010",
        form({ GFI1008: "Sim", GFI1009: "Sim" }),
        ANO,
        true
      )
    ).toBe(true);
  });

  it("desabilita GFI1016 quando GFI1009 é Sim (micromedidas)", () => {
    expect(
      isCampoHabilitadoAgua(
        "GFI1016",
        form({ GFI1008: "Sim", GFI1009: "Sim" }),
        ANO,
        true
      )
    ).toBe(false);
    expect(
      isCampoHabilitadoAgua(
        "GFI1016",
        form({ GFI1008: "Sim", GFI1009: "Não" }),
        ANO,
        true
      )
    ).toBe(true);
  });

  it("respeita tipoCampo.enable=false mesmo com dependência atendida", () => {
    expect(
      isCampoHabilitadoAgua(
        "GFI1020",
        form({ GFI1019: "Sim" }),
        ANO,
        false
      )
    ).toBe(false);
  });
});

describe("getOpcoesSelectPersonalizadasAgua — selects TEDP/OGM", () => {
  it("retorna opções CAD2001 para Local + Município", () => {
    const opcoes = getOpcoesSelectPersonalizadasAgua("CAD2001", [
      { ps_abrangencia: "Local", ps_natureza_juridica: "Município" },
    ]);
    expect(opcoes?.map((o) => o.value)).toEqual(
      expect.arrayContaining([
        "Sem Atendimento",
        "Sede e Localidades",
        "Somente Sede",
        "Somente Localidades",
      ])
    );
  });

  it("retorna opção única CAD2002 para Local + Município", () => {
    const opcoes = getOpcoesSelectPersonalizadasAgua("CAD2002", [
      { ps_abrangencia: "Local", ps_natureza_juridica: "Município" },
    ]);
    expect(opcoes).toHaveLength(1);
    expect(opcoes?.[0].value).toContain("administração pública direta");
  });

  it("retorna Inexistente em CAD2004 para Local + Autarquia", () => {
    const opcoes = getOpcoesSelectPersonalizadasAgua("CAD2004", [
      { ps_abrangencia: "Local", ps_natureza_juridica: "Autarquia" },
    ]);
    expect(opcoes?.map((o) => o.value)).toContain("Inexistente");
  });
});
