import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import {
  carregarLogosRelatorio,
  montarCabecalhoRelatorio,
} from "../shared/reportHeader";

type DocumentoRelatorio = {
  titulo?: string;
  ano?: string;
  nome_arquivo?: string;
  tem_arquivo?: boolean;
  operacao?: string;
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

export type RelatorioGestao = {
  ano?: number | string;
  municipio?: { nome?: string };
  gestao_associada?: {
    nome?: string;
    norma?: string;
    saneamento_rural?: string;
    comunidades?: string;
    descricao_comunidades?: string;
  };
  representantes?: Array<{
    nome?: string;
    cargo?: string;
    telefone?: string;
    email?: string;
  }>;
  politicas?: DocumentoRelatorio[];
  planos?: DocumentoRelatorio[];
  participacoes?: DocumentoRelatorio[];
  conselhos?: DocumentoRelatorio[];
  menus?: MenuRelatorio[];
  aviso_arquivos?: string;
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

function tituloSecao(titulo: string, cor = "#1caecc") {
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

function tabelaChaveValor(linhas: Array<[string, string]>) {
  return {
    table: {
      widths: [180, "*"],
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
        if (rowIndex === 0) return "#1caecc";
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

function textoArquivo(doc: DocumentoRelatorio) {
  if (!doc?.tem_arquivo) return "Sem anexo";
  return doc.nome_arquivo
    ? `Anexado: ${doc.nome_arquivo}`
    : "Anexado (disponível no módulo Gestão)";
}

function tabelaDocumentos(docs: DocumentoRelatorio[], comOperacao = false) {
  const cabecalho = comOperacao
    ? ["TÍTULO", "ANO", "OPERAÇÃO", "ARQUIVO"]
    : ["TÍTULO", "ANO", "ARQUIVO"];

  const linhas =
    docs.length > 0
      ? docs.map((doc) => {
          const base = [
            celula(doc.titulo || "—"),
            celula(doc.ano || "—", { alignment: "center" }),
          ];
          if (comOperacao) {
            base.push(celula(doc.operacao || "—", { alignment: "center" }));
          }
          base.push(celula(textoArquivo(doc)));
          return base;
        })
      : [
          [
            celula("Nenhum registro cadastrado.", {
              italics: true,
              color: "#78909c",
              colSpan: cabecalho.length,
            }),
            ...Array.from({ length: cabecalho.length - 1 }, () => ({})),
          ],
        ];

  return {
    table: {
      headerRows: 1,
      widths: comOperacao ? ["*", 50, 70, 150] : ["*", 50, 180],
      body: [
        cabecalho.map((titulo) =>
          celula(titulo, { bold: true, color: "#ffffff", alignment: "center" })
        ),
        ...linhas,
      ],
    },
    layout: {
      fillColor: (rowIndex: number) => {
        if (rowIndex === 0) return "#0277bd";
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
      paddingLeft: () => 3,
      paddingRight: () => 3,
      paddingTop: () => 2,
      paddingBottom: () => 2,
    },
    margin: [0, 0, 0, 8],
  };
}

export async function gestaoPDF(relatorio: RelatorioGestao) {
  pdfMake.vfs = pdfFonts.vfs || (pdfFonts as any).pdfMake?.vfs;

  if (!relatorio) {
    alert("Não existem dados de gestão cadastrados para gerar o relatório!");
    return;
  }

  const { logoTedplanDataUrl, logoSimisabDataUrl } = await carregarLogosRelatorio();
  const ano = texto(relatorio.ano);
  const municipio = texto(relatorio.municipio?.nome) || "Município";
  const ga = relatorio.gestao_associada || {};
  const content: any[] = [];

  content.push(tituloSecao("Gestão Associada", "#1caecc"));
  content.push(
    tabelaChaveValor([
      ["Nome da associação", texto(ga.nome)],
      ["Norma da associação", texto(ga.norma)],
      ["Saneamento rural", texto(ga.saneamento_rural)],
      ["Comunidades tradicionais", texto(ga.comunidades)],
      ["Breve descrição", texto(ga.descricao_comunidades)],
    ])
  );

  content.push(tituloSecao("Representantes", "#0085bd"));
  if ((relatorio.representantes || []).length === 0) {
    content.push({
      text: "Nenhum representante cadastrado.",
      italics: true,
      fontSize: 9,
      color: "#78909c",
      margin: [0, 0, 0, 8],
    });
  } else {
    content.push({
      table: {
        headerRows: 1,
        widths: ["*", 110, 90, 130],
        body: [
          ["NOME", "CARGO", "TELEFONE", "E-MAIL"].map((titulo) =>
            celula(titulo, { bold: true, color: "#ffffff", alignment: "center" })
          ),
          ...(relatorio.representantes || []).map((item) => [
            celula(item.nome),
            celula(item.cargo),
            celula(item.telefone, { alignment: "center" }),
            celula(item.email),
          ]),
        ],
      },
      layout: {
        fillColor: (rowIndex: number) => {
          if (rowIndex === 0) return "#0085bd";
          return rowIndex % 2 === 0 ? "#f4f8fb" : "#ffffff";
        },
        hLineColor: () => "#d6e2ea",
        vLineColor: () => "#d6e2ea",
      },
      margin: [0, 0, 0, 8],
    });
  }

  content.push(tituloSecao("Política Municipal de Saneamento Básico", "#0277bd"));
  content.push(tabelaDocumentos(relatorio.politicas || []));

  content.push(tituloSecao("Plano Municipal de Saneamento Básico", "#0277bd"));
  content.push(tabelaDocumentos(relatorio.planos || []));

  content.push(tituloSecao("Participação e Controle Social", "#00695c"));
  content.push(tabelaDocumentos(relatorio.participacoes || []));

  content.push(tituloSecao("Conselho Municipal", "#2e7d32"));
  content.push(tabelaDocumentos(relatorio.conselhos || [], true));

  content.push({
    text: texto(relatorio.aviso_arquivos),
    italics: true,
    fontSize: 8,
    color: "#546e7a",
    margin: [0, 2, 0, 10],
  });

  const menus = relatorio.menus || [];
  if (menus.length > 0) {
    content.push(tituloSecao("Indicadores de Gestão", "#053d68"));
    menus.forEach((menu, indice) => {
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
            lineColor: "#1caecc",
          },
        ],
        margin: [0, 0, 0, 6],
      });

      const itens = menu.itens || [];
      if (itens.length === 0) {
        content.push({
          text: "Nenhum subitem cadastrado.",
          italics: true,
          fontSize: 9,
          color: "#78909c",
          margin: [4, 0, 0, 6],
        });
        return;
      }

      itens.forEach((item) => {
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
        tituloModulo: "Gestão",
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
