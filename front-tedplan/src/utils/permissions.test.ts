import {
  buildPermissionFlags,
  canEditCadastroGestao,
  canEditPrestacaoAno,
  canManageUserOfMunicipio,
} from "./permissions";

describe("permissions SIMISAB", () => {
  it("supervisor nunca edita", () => {
    const flags = buildPermissionFlags(
      { id_usuario: 1, id_permissao: 5, id_sistema: 2, id_municipio: 10 },
      { id_usuario: 1, ano: 2025, ativo: true }
    );
    expect(canEditCadastroGestao(flags)).toBe(false);
    expect(canEditPrestacaoAno(flags, 2025, 2025)).toBe(false);
  });

  it("revisor só edita prestação no ano liberado", () => {
    const flags = buildPermissionFlags(
      { id_usuario: 2, id_permissao: 4, id_sistema: 2, id_municipio: 10 },
      { id_usuario: 2, ano: 2025, ativo: true }
    );
    expect(flags.revisorComAno).toBe(true);
    expect(canEditCadastroGestao(flags)).toBe(false);
    expect(canEditPrestacaoAno(flags, 2025, 2025)).toBe(true);
    expect(canEditPrestacaoAno(flags, 2024, 2025)).toBe(false);
  });

  it("editor simisab edita cadastro e prestação", () => {
    const flags = buildPermissionFlags(
      { id_usuario: 3, id_permissao: 3, id_sistema: 2, id_municipio: 10 },
      null
    );
    expect(canEditCadastroGestao(flags)).toBe(true);
    expect(canEditPrestacaoAno(flags, 2024, null)).toBe(true);
  });

  it("admin plataforma simisab só gerencia próprio município", () => {
    const flags = buildPermissionFlags(
      { id_usuario: 4, id_permissao: 2, id_sistema: 2, id_municipio: 10 },
      null
    );
    expect(flags.adminSimisab).toBe(true);
    expect(flags.adminTedPlan).toBe(false);
    expect(canEditCadastroGestao(flags)).toBe(true);
    expect(canManageUserOfMunicipio(flags, 10, 10)).toBe(true);
    expect(canManageUserOfMunicipio(flags, 10, 99)).toBe(false);
  });
});
