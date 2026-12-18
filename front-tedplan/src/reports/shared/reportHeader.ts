import logoTedplan from "../../img/logo_tedplan_login.png";
import logoSimisab from "../../img/logo_si.png";

function imageSrc(img: string | { src?: string }) {
  if (!img) return "";
  if (typeof img === "string") return img;
  return img.src || "";
}

async function toDataUrl(src: string): Promise<string> {
  if (!src) return "";
  if (src.startsWith("data:")) return src;

  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Não foi possível carregar a imagem: ${src}`);
  }

  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function carregarLogosRelatorio() {
  const [logoTedplanDataUrl, logoSimisabDataUrl] = await Promise.all([
    toDataUrl(imageSrc(logoTedplan as any)).catch(() => ""),
    toDataUrl(imageSrc(logoSimisab as any)).catch(() => ""),
  ]);

  return { logoTedplanDataUrl, logoSimisabDataUrl };
}

export function montarCabecalhoRelatorio({
  logoTedplanDataUrl,
  logoSimisabDataUrl,
  tituloModulo,
  municipio,
  ano,
}: {
  logoTedplanDataUrl: string;
  logoSimisabDataUrl: string;
  tituloModulo: string;
  municipio: string;
  ano?: string | number;
}) {
  const referencia = ano ? `${municipio}  ·  Ano ${ano}` : municipio;

  return {
    margin: [28, 10, 28, 0],
    stack: [
      {
        columns: [
          logoTedplanDataUrl
            ? {
                image: logoTedplanDataUrl,
                width: 78,
                alignment: "left",
                margin: [0, 4, 0, 0],
              }
            : { text: "TEDPLAN", bold: true, color: "#053d68", fontSize: 10 },
          {
            width: "*",
            stack: [
              {
                text: "Sistema Municipal de Informações",
                alignment: "center",
                bold: true,
                fontSize: 10,
                color: "#053d68",
              },
              {
                text: "de Saneamento Básico — SIMISAB",
                alignment: "center",
                bold: true,
                fontSize: 10,
                color: "#053d68",
                margin: [0, 1, 0, 2],
              },
              {
                text: tituloModulo,
                alignment: "center",
                fontSize: 9,
                color: "#0277bd",
              },
              {
                text: referencia,
                alignment: "center",
                fontSize: 8,
                color: "#607d8b",
                margin: [0, 2, 0, 0],
              },
            ],
            margin: [8, 0, 8, 0],
          },
          logoSimisabDataUrl
            ? {
                image: logoSimisabDataUrl,
                width: 42,
                alignment: "right",
              }
            : {
                text: "SIMISAB",
                bold: true,
                color: "#053d68",
                fontSize: 10,
                alignment: "right",
              },
        ],
        columnGap: 8,
      },
      {
        canvas: [
          {
            type: "line",
            x1: 0,
            y1: 0,
            x2: 539,
            y2: 0,
            lineWidth: 1,
            lineColor: "#90caf9",
          },
        ],
        margin: [0, 8, 0, 0],
      },
    ],
  };
}
