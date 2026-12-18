/**
 * Utilitários genéricos para regras condicionais de indicadores (enable/disable, valores).
 */

export type ValorEsperadoCondicional = string | string[];

export interface RegraDependenciaCampo {
  controle: string;
  valorEsperado: ValorEsperadoCondicional;
}

export interface OpcaoSelect {
  value: string;
  descricao: string;
}

export interface PrestadorCondicional {
  ps_abrangencia?: string;
  ps_natureza_juridica?: string;
}

export interface RegraSelectPrestador {
  tedpMode: "exact" | "oneOf";
  tedp: string | string[];
  ogm: string[];
  opcoes: OpcaoSelect[];
}

export function normalizarTexto(valor: unknown): string {
  if (valor === null || valor === undefined) return "";
  return String(valor).trim();
}

export function respostaEhSim(valor: unknown): boolean {
  const n = normalizarTexto(valor).toLowerCase();
  return n === "sim" || n === "s";
}

export function respostaEhNao(valor: unknown): boolean {
  const n = normalizarTexto(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return n === "nao" || n === "n";
}

/** Compara valor do campo de controle com o esperado (Sim, Não ou texto exato/parcial). */
export function valorAtendeEsperado(
  valorControle: unknown,
  valorEsperado: ValorEsperadoCondicional
): boolean {
  if (Array.isArray(valorEsperado)) {
    return valorEsperado.some((v) => valorAtendeEsperado(valorControle, v));
  }

  const esperado = normalizarTexto(valorEsperado);
  const atual = normalizarTexto(valorControle);

  if (!esperado) return Boolean(atual);
  if (esperado.toLowerCase() === "sim") return respostaEhSim(valorControle);
  if (esperado.toLowerCase() === "não" || esperado.toLowerCase() === "nao") {
    return respostaEhNao(valorControle);
  }

  if (atual === esperado) return true;
  return atual.toLowerCase().includes(esperado.toLowerCase());
}

export function obterValorCampoFormulario(
  valoresForm: Record<string, unknown>,
  codigoControle: string,
  anoSelected: string
): unknown {
  return valoresForm[`${codigoControle}_${anoSelected}`];
}

export function isCampoHabilitadoPorDependencia(
  codigoIndicador: string,
  regras: Record<string, RegraDependenciaCampo>,
  valoresForm: Record<string, unknown>,
  anoSelected: string,
  tipoCampoEnable = true
): boolean | null {
  const regra = regras[codigoIndicador];
  if (!regra) return null;

  const valorControle = obterValorCampoFormulario(
    valoresForm,
    regra.controle,
    anoSelected
  );

  return valorAtendeEsperado(valorControle, regra.valorEsperado) && tipoCampoEnable;
}

export function naturezaJuridicaAtivaCampoData(
  naturezaJuridica: string | undefined
): boolean {
  const natureza = normalizarTexto(naturezaJuridica);
  const permitidas = [
    "Autarquia",
    "Empresa pública",
    "Sociedade de economia mista",
    "Empresa privada",
    "Associação privada",
  ];
  return permitidas.some(
    (item) => item.toLowerCase() === natureza.toLowerCase()
  );
}

export function isCampoHabilitadoPorPrestador(
  codigoIndicador: string,
  codigosAtivosPorNatureza: string[],
  prestador: PrestadorCondicional | null | undefined,
  tipoCampoEnable = true
): boolean | null {
  if (!codigosAtivosPorNatureza.includes(codigoIndicador)) return null;
  return naturezaJuridicaAtivaCampoData(prestador?.ps_natureza_juridica) && tipoCampoEnable;
}

/** Habilitação por natureza jurídica conforme mapa da planilha (ex.: CAD2005/CAD2006). */
export function isCampoHabilitadoPorNaturezaMap(
  codigoIndicador: string,
  camposPorNatureza: Record<string, string[]>,
  prestador: PrestadorCondicional | null | undefined,
  tipoCampoEnable = true
): boolean | null {
  const permitidas = camposPorNatureza[codigoIndicador];
  if (!permitidas?.length) return null;
  const natureza = normalizarTexto(prestador?.ps_natureza_juridica);
  const ativo = permitidas.some(
    (item) => item.toLowerCase() === natureza.toLowerCase()
  );
  return ativo && tipoCampoEnable;
}

function naturezaCompativel(natureza: string, esperada: string): boolean {
  const n = natureza.toLowerCase();
  const e = esperada.toLowerCase();
  return n === e || n.includes(e) || e.includes(n);
}

function tedpCompativel(abrangencia: string, regra: RegraSelectPrestador): boolean {
  const valores = Array.isArray(regra.tedp) ? regra.tedp : [regra.tedp];
  if (regra.tedpMode === "oneOf" || valores.length > 1) {
    return valores.some((t) => t.toLowerCase() === abrangencia.toLowerCase());
  }
  return valores[0]?.toLowerCase() === abrangencia.toLowerCase();
}

/** Opções de select condicionadas a TEDP + OGM (planilha). */
export function getOpcoesSelectPorPrestador(
  codigoIndicador: string,
  regrasPorCodigo: Record<string, RegraSelectPrestador[]>,
  prestador?: PrestadorCondicional | null
): OpcaoSelect[] | null {
  const regras = regrasPorCodigo[codigoIndicador];
  if (!regras?.length || !prestador) return null;

  const abrangencia = normalizarTexto(prestador.ps_abrangencia);
  const natureza = normalizarTexto(prestador.ps_natureza_juridica);

  for (const regra of regras) {
    const tedpOk = tedpCompativel(abrangencia, regra);
    const ogmOk = regra.ogm.some((o) => naturezaCompativel(natureza, o));
    if (tedpOk && ogmOk) return regra.opcoes;
  }

  return null;
}
