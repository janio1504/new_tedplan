import type { GoogleChartWrapperChartType } from "react-google-charts";

/**
 * Opções de gráfico alinhadas ao visual do dashboard (home_indicadores).
 */
export function getChartOptions(
  title?: string | null,
  chartType: GoogleChartWrapperChartType = "LineChart"
) {
  const titulo =
    typeof title === "string"
      ? title
      : title && typeof title === "object" && "municipio_nome" in (title as object)
        ? String((title as { municipio_nome?: string }).municipio_nome || "")
        : "";

  const base = {
    title: titulo,
    titleTextStyle: { color: "#053d68", fontSize: 14, bold: true },
    legend: { position: "bottom" as const, textStyle: { color: "#475569", fontSize: 12 } },
    chartArea: { width: "78%", height: "68%" },
    colors: ["#0085bd"],
    backgroundColor: "#ffffff",
    hAxis: {
      textStyle: { color: "#475569", fontSize: 11 },
      titleTextStyle: { color: "#053d68", fontSize: 12 },
    },
    vAxis: {
      minValue: 0,
      textStyle: { color: "#475569", fontSize: 12 },
      titleTextStyle: { color: "#053d68", fontSize: 12 },
    },
    annotations: {
      textStyle: {
        fontSize: 12,
        color: "#334155",
        auraColor: "none",
      },
    },
    // Evitar animation.startup: causa "Cannot read properties of undefined (reading 'Do')"
    // no ChartWrapper do Google Charts.
  };

  if (chartType === "LineChart") {
    return {
      ...base,
      curveType: "function",
      pointSize: 6,
      lineWidth: 3,
    };
  }

  if (chartType === "AreaChart") {
    return {
      ...base,
      curveType: "function",
      pointSize: 5,
      lineWidth: 2,
      areaOpacity: 0.18,
    };
  }

  // ColumnChart (default bar-like)
  return {
    ...base,
    bar: { groupWidth: "55%" },
  };
}
