/**
 * Lógica compartilhada de soma automática e habilitação condicional de campos.
 */

import { useEffect, useMemo, useRef } from "react";
import {
  isCampoHabilitadoPorDependencia,
  isCampoHabilitadoPorNaturezaMap,
  PrestadorCondicional,
  RegraDependenciaCampo,
  RegraSelectPrestador,
} from "./indicadoresCondicionais";

export interface ConfigCondicionalEixo {
  dependencias: Record<string, RegraDependenciaCampo>;
  somas: Record<string, string[]>;
  camposAtivosPorNatureza?: Record<string, string[]>;
  selectRegrasPrestador?: Record<string, RegraSelectPrestador[]>;
}

export function isCampoHabilitadoEixo(
  codigoIndicador: string,
  config: ConfigCondicionalEixo,
  valoresForm: Record<string, unknown>,
  anoSelected: string,
  tipoCampoEnable: boolean,
  prestador?: PrestadorCondicional | null
): boolean {
  if (config.camposAtivosPorNatureza) {
    const porNatureza = isCampoHabilitadoPorNaturezaMap(
      codigoIndicador,
      config.camposAtivosPorNatureza,
      prestador,
      tipoCampoEnable
    );
    if (porNatureza !== null) return porNatureza;
  }

  const porDependencia = isCampoHabilitadoPorDependencia(
    codigoIndicador,
    config.dependencias,
    valoresForm,
    anoSelected,
    tipoCampoEnable
  );
  if (porDependencia !== null) return porDependencia;
  return tipoCampoEnable;
}

export function campoTemRegraCondicional(
  codigoIndicador: string,
  config: ConfigCondicionalEixo
): boolean {
  return Boolean(config.dependencias[codigoIndicador]);
}

export function useIndicadorCampoCondicional({
  codigoIndicador,
  fieldName,
  anoSelected,
  tipoCampoEnable,
  config,
  watch,
  setValue,
  prestador,
}: {
  codigoIndicador: string;
  fieldName: string;
  anoSelected: string;
  tipoCampoEnable: boolean;
  config: ConfigCondicionalEixo;
  watch?: (name?: string) => unknown;
  setValue?: (
    name: string,
    value: unknown,
    options?: { shouldValidate?: boolean; shouldDirty?: boolean }
  ) => void;
  prestador?: PrestadorCondicional | null;
}) {
  const formValues = watch ? (watch() as Record<string, unknown>) : {};

  const campoHabilitado = isCampoHabilitadoEixo(
    codigoIndicador,
    config,
    formValues,
    anoSelected,
    tipoCampoEnable,
    prestador
  );

  const temRegraCondicional = campoTemRegraCondicional(codigoIndicador, config);

  useEffect(() => {
    if (!campoHabilitado && setValue && watch) {
      const atual = watch(fieldName);
      if (atual !== "" && atual !== null && atual !== undefined) {
        setValue(fieldName, "", { shouldValidate: false, shouldDirty: false });
      }
    }
  }, [campoHabilitado, fieldName, setValue, watch]);

  const campoPrecisaSoma = config.somas[codigoIndicador];

  const camposOrigem = useMemo(() => {
    if (!campoPrecisaSoma || !anoSelected) return [] as string[];
    return campoPrecisaSoma.map((codigo) => `${codigo}_${anoSelected}`);
  }, [campoPrecisaSoma, anoSelected]);

  const campoDestino = anoSelected ? `${codigoIndicador}_${anoSelected}` : null;

  const valoresObservados =
    campoPrecisaSoma && watch && camposOrigem.length > 0
      ? camposOrigem.map((campo) => watch(campo))
      : null;

  const ultimoValorRef = useRef("");

  useEffect(() => {
    if (
      !campoPrecisaSoma ||
      !setValue ||
      !anoSelected ||
      !campoDestino ||
      !valoresObservados ||
      camposOrigem.length === 0
    ) {
      return;
    }

    const soma = valoresObservados.reduce((total: number, valor: unknown) => {
      return total + (parseFloat(String(valor)) || 0);
    }, 0);

    const novoValor = soma > 0 ? soma.toString() : "";

    if (ultimoValorRef.current !== novoValor) {
      ultimoValorRef.current = novoValor;
      setValue(campoDestino, novoValor, {
        shouldValidate: false,
        shouldDirty: false,
      });
    }
  }, [campoPrecisaSoma, setValue, anoSelected, campoDestino, camposOrigem.join(",")]);

  return { campoHabilitado, temRegraCondicional };
}
