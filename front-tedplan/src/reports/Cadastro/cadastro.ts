import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import {
  carregarLogosRelatorio,
  montarCabecalhoRelatorio,
} from "../shared/reportHeader";

type CampoRelatorio = {
  label?: string;
  valor?: string;
  unidade?: string;
};

type PrestadorRelatorio = {
  setor_responsavel?: string;
  abrangencia?: string;
  natureza_juridica?: string;
  cnpj?: string;
  telefone?: string;
  cep?: string;
  endereco?: string;
  numero?: string;
  bairro?: string;
  responsavel?: string;
  cargo?: string;
  email?: string;
};

type IndicadorRelatorio = {
  codigo?: string;
  descricao?: string;
  unidade?: string;
  valor?: string;
};

type ItemRelatorio = {
  nome?: string;
  indicadores?: IndicadorRelatorio[];
};

type MenuRelatorio = {
  titulo?: string;
  itens?: ItemRelatorio[];
};

export type RelatorioCadastro = {
  ano?: number | string;
  municipio?: {
    nome?: string;
    codigo_ibge?: string;
    cnpj?: string;
    nome_prefeitura?: string;
    cep?: string;
    endereco?: string;
    numero?: string;
    bairro?: string;
    telefone?: string;
    email?: string;
    prefeito?: string;
  };
  titular?: Record<string, string>;
  prestadores?: {
    agua?: PrestadorRelatorio;
    esgoto?: PrestadorRelatorio;
    drenagem?: PrestadorRelatorio;
    residuos?: PrestadorRelatorio;
  };
  regulador?: Record<string, string>;
  controle_social?: Record<string, string>;
  responsavel_simisab?: Record<string, string>;
  dados_geograficos?: CampoRelatorio[];
  dados_demograficos?: CampoRelatorio[];
  menus?: MenuRelatorio[];
};

function texto(valor: unknown) {
  return valor == null ? "" : String(valor);
}

function celula(valor: unknown, extra: Record<string, unknown> = {}) {
  return {
    text: texto(valor),
    fontSize: 8,
    margin: [2, 2, 2, 2],
    ...extra,
  };
}

function tituloSecao(titulo: string, cor = "#0085bd") {
  return {
    table: {
      widths: ["*"],
      body: [
        [
          {
            text: titulo.toUpperCase(),
            color: "#ffffff",
            bold: true,
            fontSize: 11,
            margin: [6, 5, 6, 5],
            fillColor: cor,
          },
        ],
      ],
    },
    layout: "noBorders",
    margin: [0, 10, 0, 6],
  };
}

function subtitulo(textoTitulo: string) {
  return {
    text: textoTitulo,
    fontSize: 10,
    bold: true,
    color: "#01579b",
    margin: [0, 6, 0, 4],
  };
}

function tabelaChaveValor(linhas: Array<[string, string]>, corCabecalho = "#0085bd") {
  return {
    table: {
      widths: [190, "*"],
      body: [
        [
          celula("DESCRIÇÃO", { bold: true, color: "#ffffff" }),
          celula("VALOR", { bold: true, color: "#ffffff" }),
        ],
        ...linhas.map(([label, valor]) => [
          celula(label, { bold: true, color: "#37474f" }),
          celula(valor || "—"),
        ]),
      ],
    },
    layout: {
      fillColor: (rowIndex: number) => {
        if (rowIndex === 0) return corCabecalho;
        return rowIndex % 2 === 0 ? "#f4f8fb" : "#ffffff";
      },
      hLineColor: () => "#d6e2ea",
      vLineColor: () => "#d6e2ea",
      paddingLeft: () => 3,
      paddingRight: () => 3,
      paddingTop: () => 2,
      paddingBottom: () => 2,
    },
    margin: [0, 0, 0, 8],
  };
}

function tabelaCampos(campos: CampoRelatorio[], corCabecalho = "#0277bd") {
  return {
    table: {
      widths: ["*", 110, 70],
      body: [
        [
          celula("DESCRIÇÃO", { bold: true, color: "#ffffff" }),
          celula("VALOR", { bold: true, color: "#ffffff", alignment: "center" }),
          celula("UNIDADE", { bold: true, color: "#ffffff", alignment: "center" }),
        ],
        ...(campos.length > 0
          ? campos.map((campo) => [
              celula(campo.label),
              celula(campo.valor || "—", { alignment: "center" }),
              celula(campo.unidade || "—", { alignment: "center", color: "#546e7a" }),
            ])
          : [
              [
                celula("Nenhum dado cadastrado.", {
                  italics: true,
                  color: "#78909c",
                  colSpan: 3,
                }),
                {},
                {},
              ],
            ]),
      ],
    },
    layout: {
      fillColor: (rowIndex: number) => {
        if (rowIndex === 0) return corCabecalho;
        return rowIndex % 2 === 0 ? "#f4f8fb" : "#ffffff";
      },
      hLineColor: () => "#d6e2ea",
      vLineColor: () => "#d6e2ea",
    },
    margin: [0, 0, 0, 8],
  };
}

function linhasPrestador(prestador: PrestadorRelatorio = {}): Array<[string, string]> {
  return [
    ["Setor responsável", texto(prestador.setor_responsavel)],
    ["Abrangência", texto(prestador.abrangencia)],
    ["Natureza jurídica", texto(prestador.natureza_juridica)],
    ["CNPJ", texto(prestador.cnpj)],
    ["Telefone", texto(prestador.telefone)],
    ["CEP", texto(prestador.cep)],
    ["Endereço", texto(prestador.endereco)],
    ["Número", texto(prestador.numero)],
    ["Bairro", texto(prestador.bairro)],
    ["Nome do responsável", texto(prestador.responsavel)],
    ["Cargo", texto(prestador.cargo)],
    ["E-mail", texto(prestador.email)],
  ];
}

function tabelaIndicadores(indicadores: IndicadorRelatorio[], ano: string) {
  const cabecalho = ["CÓDIGO", "DESCRIÇÃO DO INDICADOR", `VALOR - ANO: ${ano}`, "UNIDADE"].map(
    (titulo) =>
      celula(titulo, {
        bold: true,
        color: "#ffffff",
        fontSize: 8,
        alignment: titulo.startsWith("VALOR") || titulo === "UNIDADE" ? "center" : "left",
      })
  );

  const linhas =
    indicadores.length > 0
      ? indicadores.map((indicador) => [
          celula(indicador.codigo, { bold: true, color: "#37474f" }),
          celula(indicador.descricao),
          celula(indicador.valor, { alignment: "center" }),
          celula(indicador.unidade, { alignment: "center", color: "#546e7a" }),
        ])
      : [
          [
            celula("Nenhum indicador neste item.", {
              italics: true,
              color: "#78909c",
              colSpan: 4,
            }),
            {},
            {},
            {},
          ],
        ];

  return {
    table: {
      headerRows: 1,
      widths: [68, "*", 130, 58],
      body: [cabecalho, ...linhas],
    },
    layout: {
      fillColor: (rowIndex: number) => {
        if (rowIndex === 0) return "#1e88e5";
        return rowIndex % 2 === 0 ? "#f4f8fb" : "#ffffff";
      },
      hLineColor: () => "#d6e2ea",
      vLineColor: () => "#d6e2ea",
    },
    margin: [0, 0, 0, 8],
  };
}

export async function cadastroPDF(relatorio: RelatorioCadastro) {
  pdfMake.vfs = pdfFonts.vfs || (pdfFonts as any).pdfMake?.vfs;

  if (!relatorio?.municipio) {
    alert("Não existem dados de cadastro para gerar o relatório!");
    return;
  }

  const { logoTedplanDataUrl, logoSimisabDataUrl } = await carregarLogosRelatorio();
  const ano = texto(relatorio.ano);
  const municipio = texto(relatorio.municipio.nome) || "Município";
  const content: any[] = [];
  const prestadores = relatorio.prestadores || {};

  content.push(tituloSecao("Dados do Município", "#0085bd"));
  content.push(
    tabelaChaveValor([
      ["Código do IBGE", texto(relatorio.municipio.codigo_ibge)],
      ["Município", texto(relatorio.municipio.nome)],
      ["CNPJ", texto(relatorio.municipio.cnpj)],
      ["Nome da prefeitura", texto(relatorio.municipio.nome_prefeitura)],
      ["CEP", texto(relatorio.municipio.cep)],
      ["Endereço", texto(relatorio.municipio.endereco)],
      ["Número", texto(relatorio.municipio.numero)],
      ["Bairro", texto(relatorio.municipio.bairro)],
      ["Telefone", texto(relatorio.municipio.telefone)],
      ["E-mail", texto(relatorio.municipio.email)],
      ["Nome do prefeito", texto(relatorio.municipio.prefeito)],
    ])
  );

  content.push(tituloSecao("Titular dos Serviços Municipais de Saneamento", "#1caecc"));
  content.push(
    tabelaChaveValor(
      [
        ["Setor responsável", texto(relatorio.titular?.setor_responsavel)],
        ["Telefone comercial", texto(relatorio.titular?.telefone_comercial)],
        ["Nome do responsável", texto(relatorio.titular?.responsavel)],
        ["Cargo", texto(relatorio.titular?.cargo)],
        ["Telefone", texto(relatorio.titular?.telefone)],
        ["E-mail", texto(relatorio.titular?.email)],
      ],
      "#1caecc"
    )
  );

  content.push(tituloSecao("Prestadores dos Serviços de Saneamento Básico", "#0277bd"));
  content.push(subtitulo("Abastecimento de Água"));
  content.push(tabelaChaveValor(linhasPrestador(prestadores.agua), "#1e88e5"));
  content.push(subtitulo("Esgotamento Sanitário"));
  content.push(tabelaChaveValor(linhasPrestador(prestadores.esgoto), "#6a1b9a"));
  content.push(subtitulo("Drenagem e Águas Pluviais"));
  content.push(tabelaChaveValor(linhasPrestador(prestadores.drenagem), "#00838f"));
  content.push(subtitulo("Limpeza Pública e Resíduos Sólidos"));
  content.push(tabelaChaveValor(linhasPrestador(prestadores.residuos), "#ef6c00"));

  content.push(
    tituloSecao("Regulador e Fiscalizador dos Serviços Municipais de Saneamento", "#455a64")
  );
  content.push(
    tabelaChaveValor(
      [
        ["Setor responsável", texto(relatorio.regulador?.setor_responsavel)],
        ["Telefone comercial", texto(relatorio.regulador?.telefone_comercial)],
        ["Nome do responsável", texto(relatorio.regulador?.responsavel)],
        ["Cargo", texto(relatorio.regulador?.cargo)],
        ["Função", texto(relatorio.regulador?.funcao)],
        ["Telefone", texto(relatorio.regulador?.telefone)],
        ["E-mail", texto(relatorio.regulador?.email)],
        ["Descrição", texto(relatorio.regulador?.descricao)],
      ],
      "#455a64"
    )
  );

  content.push(tituloSecao("Controle Social e Responsável pelo SIMISAB", "#2e7d32"));
  content.push(subtitulo("Controle Social"));
  content.push(
    tabelaChaveValor(
      [
        ["Setor responsável", texto(relatorio.controle_social?.setor_responsavel)],
        ["Telefone", texto(relatorio.controle_social?.telefone)],
        ["E-mail", texto(relatorio.controle_social?.email)],
      ],
      "#2e7d32"
    )
  );
  content.push(subtitulo("Responsável pelo SIMISAB"));
  content.push(
    tabelaChaveValor(
      [
        ["Nome", texto(relatorio.responsavel_simisab?.nome)],
        ["Telefone", texto(relatorio.responsavel_simisab?.telefone)],
        ["E-mail", texto(relatorio.responsavel_simisab?.email)],
      ],
      "#00695c"
    )
  );

  const camposGeo = (relatorio.dados_geograficos || []).filter(
    (c) => texto(c?.valor).trim() !== ""
  );
  const camposDemo = (relatorio.dados_demograficos || []).filter(
    (c) => texto(c?.valor).trim() !== ""
  );

  if (camposGeo.length > 0) {
    content.push(tituloSecao("Dados Geográficos", "#0277bd"));
    content.push(tabelaCampos(camposGeo, "#0277bd"));
  }

  if (camposDemo.length > 0) {
    content.push(tituloSecao("Dados Demográficos", "#00838f"));
    content.push(tabelaCampos(camposDemo, "#00838f"));
  }

  const menus = relatorio.menus || [];
  const menusComIndicadores = menus.filter((menu) =>
    (menu.itens || []).some((item) => (item.indicadores || []).length > 0)
  );

  if (menusComIndicadores.length > 0) {
    content.push(tituloSecao("Indicadores de Cadastro", "#053d68"));
    menusComIndicadores.forEach((menu, indice) => {
      content.push({
        text: texto(menu.titulo),
        fontSize: 12,
        bold: true,
        color: "#0d47a1",
        margin: [0, indice === 0 ? 0 : 8, 0, 2],
      });
      content.push({
        canvas: [
          {
            type: "line",
            x1: 0,
            y1: 0,
            x2: 539,
            y2: 0,
            lineWidth: 1.2,
            lineColor: "#0085bd",
          },
        ],
        margin: [0, 0, 0, 6],
      });

      (menu.itens || []).forEach((item) => {
        if (!(item.indicadores || []).length) return;
        content.push(subtitulo(texto(item.nome)));
        content.push(tabelaIndicadores(item.indicadores || [], ano));
      });
    });
  }

  const docConfig: any = {
    pageSize: "A4",
    pageOrientation: "portrait",
    pageMargins: [28, 88, 28, 32],
    header: () =>
      montarCabecalhoRelatorio({
        logoTedplanDataUrl,
        logoSimisabDataUrl,
        tituloModulo: "Cadastro",
        municipio,
        ano,
      }),
    footer: (currentPage: number, pageCount: number) => ({
      text: `${currentPage} / ${pageCount}`,
      alignment: "right",
      fontSize: 8,
      color: "#78909c",
      margin: [0, 8, 28, 0],
    }),
    content,
  };

  pdfMake.createPdf(docConfig).open();
}
