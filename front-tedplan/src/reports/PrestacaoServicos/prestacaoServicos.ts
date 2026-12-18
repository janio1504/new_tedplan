import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import {
  carregarLogosRelatorio,
  montarCabecalhoRelatorio,
} from "../shared/reportHeader";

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

type UnidadeRelatorio = {
  nome?: string;
  tipo?: string;
  indicadores?: IndicadorRelatorio[];
};

type EixoRelatorio = {
  id_eixo?: number;
  nome?: string;
  menus?: MenuRelatorio[];
  unidades?: UnidadeRelatorio[];
};

export type RelatorioPrestacao = {
  ano?: number | string;
  municipio?: { nome?: string };
  eixos?: EixoRelatorio[];
};

const CORES_EIXO: Record<number, string> = {
  1: "#1e88e5",
  2: "#00838f",
  3: "#6a1b9a",
  4: "#ef6c00",
  5: "#2e7d32",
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
      dontBreakRows: false,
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

export async function prestacaoServicos(relatorio: RelatorioPrestacao) {
  pdfMake.vfs = pdfFonts.vfs || (pdfFonts as any).pdfMake?.vfs;

  const eixos = relatorio?.eixos || [];
  if (eixos.length === 0) {
    alert("Não há eixos cadastrados para gerar o relatório de prestação de serviços.");
    return;
  }

  const { logoTedplanDataUrl, logoSimisabDataUrl } = await carregarLogosRelatorio();

  const ano = texto(relatorio.ano);
  const municipio = texto(relatorio.municipio?.nome) || "Município";
  const content: any[] = [];

  eixos.forEach((eixo, indice) => {
    const cor = CORES_EIXO[eixo.id_eixo || 0] || "#0277bd";
    content.push({
      table: {
        widths: ["*"],
        body: [
          [
            {
              text: texto(eixo.nome).toUpperCase(),
              color: "#ffffff",
              bold: true,
              fontSize: 13,
              margin: [6, 5, 6, 5],
              fillColor: cor,
            },
          ],
        ],
      },
      layout: "noBorders",
      margin: [0, indice === 0 ? 0 : 8, 0, 8],
      ...(indice === 0 ? {} : { pageBreak: "before" }),
    });

    const menus = eixo.menus || [];
    if (menus.length === 0) {
      content.push({
        text: "Nenhum menu cadastrado neste eixo.",
        italics: true,
        fontSize: 9,
        color: "#78909c",
        margin: [0, 0, 0, 8],
      });
    }

    menus.forEach((menu) => {
      content.push({
        text: texto(menu.titulo),
        fontSize: 12,
        bold: true,
        color: "#0d47a1",
        margin: [0, 8, 0, 2],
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
            lineColor: cor,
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
        content.push({
          text: texto(item.nome),
          fontSize: 10,
          bold: true,
          color: "#01579b",
          margin: [0, 6, 0, 4],
        });
        content.push(tabelaIndicadores(item.indicadores || [], ano));
      });
    });

    content.push({
      text: "Unidades",
      fontSize: 12,
      bold: true,
      color: "#0d47a1",
      margin: [0, 10, 0, 2],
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
          lineColor: cor,
        },
      ],
      margin: [0, 0, 0, 6],
    });

    const unidades = eixo.unidades || [];
    if (unidades.length === 0) {
      content.push({
        text: "Nenhuma unidade cadastrada neste eixo.",
        italics: true,
        fontSize: 9,
        color: "#78909c",
        margin: [4, 0, 0, 8],
      });
      return;
    }

    unidades.forEach((unidade) => {
      const tipo = texto(unidade.tipo);
      content.push({
        text: tipo ? `${texto(unidade.nome)} — ${tipo}` : texto(unidade.nome),
        fontSize: 10,
        bold: true,
        color: "#01579b",
        margin: [0, 6, 0, 4],
      });
      content.push(tabelaIndicadores(unidade.indicadores || [], ano));
    });
  });

  const docConfig: any = {
    pageSize: "A4",
    pageOrientation: "portrait",
    pageMargins: [28, 88, 28, 32],
    header: () =>
      montarCabecalhoRelatorio({
        logoTedplanDataUrl,
        logoSimisabDataUrl,
        tituloModulo: "Prestação de Serviços",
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
