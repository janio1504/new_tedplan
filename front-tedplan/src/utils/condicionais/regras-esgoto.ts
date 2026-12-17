// Regras do eixo Esgoto — editar aqui quando a planilha Condicionais mudar.

import { RegraDependenciaCampo, RegraSelectPrestador } from "../indicadoresCondicionais";

export const CONFIGURACOES_SOMA_ESGOTO: Record<string, string[]> = {
  GFI1103: ["GFI1101", "GFI1102"],
  GFI1105: ["GFI1103", "GFI1104"],
  GFI2108: ["GFI2101", "GFI2102", "GFI2103", "GFI2104", "GFI2105", "GFI2106", "GFI2107"],
  GFI2112: ["GFI2109", "GFI2110", "GFI2111"],
  GFI2118: ["GFI2112", "GFI2116", "GFI2117"],
  GFI2120: ["GFI2108", "GFI2109", "GFI2110", "GFI2116", "GFI2117", "GFI2119"],
  GFI2124: ["GFI2121", "GFI2122", "GFI2123", "GFI2127", "GFI2131", "GFI2132"],
  GFI2127: ["GFI2125", "GFI2126"],
  GFI2130: ["GFI2128", "GFI2129"],
  GFI2136: ["GFI2133", "GFI2134", "GFI2135", "GFI2139", "GFI2142", "GFI2143", "GFI2144"],
  GFI2139: ["GFI2137", "GFI2138"],
  GFI2142: ["GFI2140", "GFI2141"],
  GFI2147: ["GFI2145", "GFI2146"],
  GTE0023: ["GTE0001", "GTE0002"],
  TEDGTA001: ["GTA0003", "GTA0005"],
};

export const DEPENDENCIAS_CAMPOS_ESGOTO: Record<string, RegraDependenciaCampo> = {
  CAD2102A: { controle: "CAD2102", valorEsperado: "Outra situação (especificar)." },
  CAD2104A: { controle: "CAD2104", valorEsperado: "Outro (especifique)." },
  GFI1109: { controle: "GFI1108", valorEsperado: "Sim" },
  GFI1109A: { controle: "GFI1109", valorEsperado: "Outro (especifique)" },
  GTE2010A: { controle: "GTE2010", valorEsperado: "Outro (especifique)" },
  GTE2107A: { controle: "GTE2107", valorEsperado: "Outro (especifique)" },
  GTE2125A: { controle: "GTE2125", valorEsperado: "Outro (especifique)" },
  GTE3003A: { controle: "GTE3003", valorEsperado: "Outro (especifique)" },
  GTE3101A: { controle: "GTE3101", valorEsperado: "Outro (especifique)" },
};

export const CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_ESGOTO: Record<string, string[]> = {
  CAD2105: ["Autarquia", "Empresa pública", "Sociedade de economia mista", "Empresa privada", "Associação privada"],
  CAD2106: ["Autarquia", "Empresa pública", "Sociedade de economia mista", "Empresa privada", "Associação privada"],
};

export const SELECT_REGRAS_PRESTADOR_ESGOTO: Record<string, RegraSelectPrestador[]> = {
  CAD2101: [
    {
      tedpMode: "exact",
      tedp: "Local",
      ogm: ["Município", "Autarquia", "Empresa pública", "Sociedade de economia mista"],
      opcoes: [
        { value: "Sem Atendimento", descricao: "Sem Atendimento" },
        { value: "Sede e Localidades", descricao: "Sede e Localidades" },
        { value: "Somente Sede", descricao: "Somente Sede" },
        { value: "Somente Localidades", descricao: "Somente Localidades" },
      ],
    },
    {
      tedpMode: "exact",
      tedp: "Regional",
      ogm: ["Autarquia", "Empresa pública", "Sociedade de economia mista", "Empresa privada"],
      opcoes: [
        { value: "Sem delegação atendendo", descricao: "Sem delegação atendendo" },
        { value: "Sede e Localidades - SDSL,", descricao: "Sede e Localidades - SDSL," },
        { value: "Sem delegação atendendo Sede - SDS,", descricao: "Sem delegação atendendo Sede - SDS," },
        { value: "Sem delegação atendendo Localidades - SDL,", descricao: "Sem delegação atendendo Localidades - SDL," },
        { value: "Com delegação sem atendimento - DSA,", descricao: "Com delegação sem atendimento - DSA," },
        { value: "Com delegação atendendo Sede e Localidades - DSL,", descricao: "Com delegação atendendo Sede e Localidades - DSL," },
        { value: "Com Delegação atendendo apenas Sede - DS,", descricao: "Com Delegação atendendo apenas Sede - DS," },
        { value: "Com Delegação atendendo apenas localidades - DL.", descricao: "Com Delegação atendendo apenas localidades - DL." },
      ],
    },
    {
      tedpMode: "oneOf",
      tedp: ["Local", "Regional"],
      ogm: ["Associação privada"],
      opcoes: [
        { value: "Sem Atendimento", descricao: "Sem Atendimento" },
        { value: "Sede e Localidades", descricao: "Sede e Localidades" },
        { value: "Somente Sede", descricao: "Somente Sede" },
        { value: "Somente Localidades", descricao: "Somente Localidades" },
      ],
    },
  ],
  CAD2102: [
    {
      tedpMode: "exact",
      tedp: "Local",
      ogm: ["Município"],
      opcoes: [
        { value: "Prestação direta por órgão da administração pública direta.", descricao: "Prestação direta por órgão da administração pública direta." },
      ],
    },
    {
      tedpMode: "exact",
      tedp: "Local",
      ogm: ["Autarquia", "Empresa pública", "Sociedade de economia mista"],
      opcoes: [
        { value: "Prestação direta por entidade da administração pública indireta.", descricao: "Prestação direta por entidade da administração pública indireta." },
      ],
    },
    {
      tedpMode: "exact",
      tedp: "Regional",
      ogm: ["Autarquia", "Empresa pública", "Sociedade de economia mista"],
      opcoes: [
        { value: "Prestação indireta delegada mediante concessão para empresa privada ou estatal,", descricao: "Prestação indireta delegada mediante concessão para empresa privada ou estatal," },
        { value: "Prestação indireta delegada mediante contrato de programa,", descricao: "Prestação indireta delegada mediante contrato de programa," },
        { value: "Outra situação (especificar).", descricao: "Outra situação (especificar)." },
      ],
    },
    {
      tedpMode: "oneOf",
      tedp: ["Local", "Regional"],
      ogm: ["Empresa privada"],
      opcoes: [
        { value: "Prestação indireta delegada mediante concessão para empresa privada,", descricao: "Prestação indireta delegada mediante concessão para empresa privada," },
        { value: "Prestação indireta delegada mediante concessão para empresa estatal,", descricao: "Prestação indireta delegada mediante concessão para empresa estatal," },
        { value: "Outra situação (especificar).", descricao: "Outra situação (especificar)." },
      ],
    },
    {
      tedpMode: "oneOf",
      tedp: ["Local", "Regional"],
      ogm: ["Associação privada"],
      opcoes: [
        { value: "Prestação indireta delegada para associação civil,", descricao: "Prestação indireta delegada para associação civil," },
        { value: "Prestação indireta delegada para associação comunitária,", descricao: "Prestação indireta delegada para associação comunitária," },
        { value: "Outra situação (especificar).", descricao: "Outra situação (especificar)." },
      ],
    },
  ],
  CAD2104: [
    {
      tedpMode: "exact",
      tedp: "Local",
      ogm: ["Município", "Autarquia", "Empresa pública", "Sociedade de economia mista"],
      opcoes: [
        { value: "Inexistente", descricao: "Inexistente" },
      ],
    },
    {
      tedpMode: "exact",
      tedp: "Regional",
      ogm: ["Autarquia", "Empresa pública", "Sociedade de economia mista"],
      opcoes: [
        { value: "Contrato de programa,", descricao: "Contrato de programa," },
        { value: "Contrato de concessão,", descricao: "Contrato de concessão," },
        { value: "Inexistente,", descricao: "Inexistente," },
        { value: "Outro (especifique).", descricao: "Outro (especifique)." },
      ],
    },
    {
      tedpMode: "oneOf",
      tedp: ["Local", "Regional"],
      ogm: ["Empresa privada"],
      opcoes: [
        { value: "Contrato de concessão,", descricao: "Contrato de concessão," },
        { value: "Inexistente,", descricao: "Inexistente," },
        { value: "Outro (especifique).", descricao: "Outro (especifique)." },
      ],
    },
    {
      tedpMode: "oneOf",
      tedp: ["Local", "Regional"],
      ogm: ["Associação privada"],
      opcoes: [
        { value: "Convênio administrativo (para associações civis ou", descricao: "Convênio administrativo (para associações civis ou" },
        { value: "comunitárias),", descricao: "comunitárias)," },
        { value: "Inexistente,", descricao: "Inexistente," },
        { value: "Outro (especifique).", descricao: "Outro (especifique)." },
      ],
    },
  ],
};

