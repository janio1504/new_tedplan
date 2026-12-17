import { campoTemRegraCondicional } from "./indicadorCampoCondicional";
import { CONFIG_CONDICIONAL_AGUA } from "./indicadoresCondicionaisAgua";
import { CONFIG_CONDICIONAL_DRENAGEM } from "./indicadoresCondicionaisDrenagem";
import { CONFIG_CONDICIONAL_ESGOTO } from "./indicadoresCondicionaisEsgoto";
import { CONFIG_CONDICIONAL_INSTITUCIONAL } from "./indicadoresCondicionaisInstitucional";
import { CONFIG_CONDICIONAL_RESIDUOS } from "./indicadoresCondicionaisResiduos";

describe("campoTemRegraCondicional — helper compartilhado", () => {
  it("identifica campo com dependência em cada eixo", () => {
    expect(campoTemRegraCondicional("GFI1010", CONFIG_CONDICIONAL_AGUA)).toBe(true);
    expect(campoTemRegraCondicional("GFI1109A", CONFIG_CONDICIONAL_ESGOTO)).toBe(true);
    expect(campoTemRegraCondicional("GAP0402", CONFIG_CONDICIONAL_DRENAGEM)).toBe(true);
    expect(campoTemRegraCondicional("GTR1503", CONFIG_CONDICIONAL_RESIDUOS)).toBe(true);
    expect(campoTemRegraCondicional("OGM4201", CONFIG_CONDICIONAL_INSTITUCIONAL)).toBe(true);
  });

  it("retorna false para campo sem dependência", () => {
    expect(campoTemRegraCondicional("GFI9999", CONFIG_CONDICIONAL_AGUA)).toBe(false);
    expect(campoTemRegraCondicional("CAD2105", CONFIG_CONDICIONAL_ESGOTO)).toBe(false);
  });
});
