// Regras do eixo Água — editar aqui quando a planilha Condicionais mudar.

import { RegraDependenciaCampo, RegraSelectPrestador } from "../indicadoresCondicionais";

export const CONFIGURACOES_SOMA_AGUA: Record<string, string[]> = {
  DFE0001: ["DFE0002", "DF00030"],
  GFI2008: ["GFI2001", "GFI2002", "GFI2003", "GFI2004", "GFI2005", "GFI2006", "GFI2007"],
  GFI2012: ["GFI2009", "GFI2010", "GFI2011"],
  GFI2016: ["GFI2013", "GFI2014", "GFI2015"],
  GFI2018: ["GFI2012", "GFI2016", "GFI2017"],
  GFI2020: ["GFI2008", "GFI2009", "GFI2010", "GFI2016", "GFI2017", "GFI2019"],
  GFI2024: ["GFI2021", "GFI2022", "GFI2023", "GFI2027", "GFI2030", "GFI2031", "GFI2032"],
  GFI2027: ["GFI2025", "GFI2026"],
  GFI2030: ["GFI2028", "GFI2029"],
  GFI2036: ["GFI2033", "GFI2034", "GFI2035", "GFI2039", "GFI2042", "GFI2043", "GFI2044"],
  GFI2039: ["GFI2037", "GFI2038"],
  GFI2042: ["GFI2040", "GFI2041"],
  GFI2047: ["GFI2045", "GFI2046"],
  GTA0019: ["GTA0001", "GTA0002"],
  GTA1014: ["GTA1001", "GTA1009"],
  GTA1207: ["GTA1204", "GTA1205", "GTA1206"],
  GTA1211: ["GTA1209", "GTA1210"],
  GTA1214: ["GTA1212", "GTA1213"],
  GTA1217: ["GTA1215", "GTA1216"],
  TEDGTA001: ["GTA0003", "GTA0005"],
};

export const DEPENDENCIAS_CAMPOS_AGUA: Record<string, RegraDependenciaCampo> = {
  CAD2002A: { controle: "CAD2002", valorEsperado: "Outra situação (especificar)." },
  CAD2004A: { controle: "CAD2004", valorEsperado: "Outro (especifique)." },
  GFI1009: { controle: "GFI1008", valorEsperado: "Sim" },
  GFI1010: { controle: "GFI1009", valorEsperado: "Sim" },
  GFI1010A: { controle: "GFI1010", valorEsperado: "Outro (especifique)" },
  GFI1013: { controle: "GFI1009", valorEsperado: "Sim" },
  GFI1013A: { controle: "GFI1013", valorEsperado: "Outro (especifique)" },
  GFI1016: { controle: "GFI1009", valorEsperado: "Não" },
  GFI1016A: { controle: "GFI1016", valorEsperado: "Outro (especifique)" },
  GFI1020: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1021: { controle: "GFI1020", valorEsperado: "Sim" },
  GFI1022: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1023: { controle: "GFI1022", valorEsperado: "Sim" },
  GFI1024: { controle: "GFI1023", valorEsperado: "Sim" },
  GFI1025: { controle: "GFI1023", valorEsperado: "Sim" },
  GFI1026: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1027: { controle: "GFI1026", valorEsperado: "Sim" },
  GFI1028: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1029: { controle: "GFI1028", valorEsperado: "Sim" },
  GFI1030: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1031: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1032: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1033: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1034: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1035: { controle: "GFI1019", valorEsperado: "Sim" },
  GFI1035A: { controle: "GFI1035", valorEsperado: "Sim" },
  GTA2018A: { controle: "GTA2018", valorEsperado: "Outro (especifique)" },
  GTA2108A: { controle: "GTA2108", valorEsperado: "Outro (especifique)" },
  GTA2208A: { controle: "GTA2208", valorEsperado: "Outro (especifique)" },
  GTA2214A: { controle: "GTA2214", valorEsperado: "Outro (especifique)" },
  GTA2305A: { controle: "GTA2305", valorEsperado: "Outro (especifique)" },
  GTA2306A: { controle: "GTA2306", valorEsperado: "Outro (especifique)" },
  GTA3004A: { controle: "GTA3004", valorEsperado: "Outro (especifique)" },
};

export const CAMPOS_ATIVOS_POR_NATUREZA_JURIDICA_AGUA: Record<string, string[]> = {
  CAD2005: ["Autarquia", "Empresa pública", "Sociedade de economia mista", "Empresa privada", "Associação privada"],
  CAD2006: ["Autarquia", "Empresa pública", "Sociedade de economia mista", "Empresa privada", "Associação privada"],
};

export const SELECT_REGRAS_PRESTADOR_AGUA: Record<string, RegraSelectPrestador[]> = {
  CAD2001: [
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
  CAD2002: [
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
  CAD2004: [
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

