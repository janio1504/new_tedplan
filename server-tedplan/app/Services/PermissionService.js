"use strict";

const Database = use("Database");

function toNum(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

class PermissionService {
  async getUsuarioComPermissao(idUsuario) {
    const id = toNum(idUsuario);
    if (!id) return null;

    const db = Database.connection("tedplan_db");
    const rows = await db
      .select(
        "u.id_usuario",
        "u.login",
        "u.ativo",
        "u.id_municipio",
        "u.id_tipo_usuario",
        "ps.id_permissao",
        "ps.id_sistema"
      )
      .from("tedplan.usuario as u")
      .leftJoin("tedplan.permissao_sistema as ps", "u.id_usuario", "ps.id_usuario")
      .where("u.id_usuario", id)
      .limit(1);

    return rows && rows[0] ? rows[0] : null;
  }

  async getEditorSimisabPorAno(idUsuario) {
    const id = toNum(idUsuario);
    if (!id) return null;

    const db = Database.connection("tedplan_db");
    const rows = await db
      .select("*")
      .from("tedplan.editor_simisab_por_ano")
      .where("id_usuario", id)
      .where("ativo", true)
      .whereNotNull("ano")
      .orderBy("id_editor_simisab", "desc")
      .limit(1);

    return rows && rows[0] ? rows[0] : null;
  }

  buildFlags(usuario, editorPorAno) {
    const idPerm = toNum(usuario && usuario.id_permissao);
    const idSistema = toNum(usuario && usuario.id_sistema);
    const temAno =
      !!editorPorAno &&
      toNum(editorPorAno.id_usuario) === toNum(usuario && usuario.id_usuario) &&
      toNum(editorPorAno.ano) != null;

    const isRevisor = idPerm === 4;

    return {
      adminGeral: idPerm === 1,
      adminTedPlan: idPerm === 2 && idSistema === 1,
      adminSimisab: idPerm === 2 && idSistema === 2,
      editorTedPlan: idPerm === 3 && idSistema === 1,
      editorSimisab: idPerm === 3 && idSistema === 2,
      isRevisor,
      revisorComAno: isRevisor && temAno,
      supervisor: idPerm === 5,
      anoLiberado: temAno ? toNum(editorPorAno.ano) : null,
      idMunicipio: toNum(usuario && usuario.id_municipio),
    };
  }

  canEditCadastroGestao(flags) {
    if (!flags || flags.supervisor || flags.isRevisor) return false;
    return (
      flags.adminGeral ||
      flags.adminSimisab ||
      flags.editorSimisab ||
      flags.adminTedPlan
    );
  }

  canEditPrestacao(flags, ano) {
    if (!flags || flags.supervisor) return false;
    if (
      flags.adminGeral ||
      flags.adminSimisab ||
      flags.editorSimisab ||
      flags.adminTedPlan
    ) {
      return true;
    }
    if (flags.revisorComAno) {
      const a = toNum(ano);
      return a != null && a === flags.anoLiberado;
    }
    return false;
  }

  canManageUsers(flags) {
    return !!(
      flags &&
      (flags.adminGeral || flags.adminTedPlan || flags.adminSimisab)
    );
  }

  sameMunicipio(flags, idMunicipioAlvo) {
    if (!flags) return false;
    if (flags.adminGeral) return true;
    const a = flags.idMunicipio;
    const t = toNum(idMunicipioAlvo);
    return a != null && t != null && a === t;
  }

  municipioDoRequest(request) {
    const body = request.all ? request.all() : {};
    const params = request.params || {};
    return (
      toNum(body.id_municipio) ||
      toNum(body.idMunicipio) ||
      toNum(params.id_municipio) ||
      toNum(request.qs && request.qs.id_municipio) ||
      null
    );
  }

  anoDoRequest(request) {
    const body = request.all ? request.all() : {};
    if (body.ano != null) return toNum(body.ano);
    if (Array.isArray(body.valoresIndicadores) && body.valoresIndicadores[0]) {
      return toNum(body.valoresIndicadores[0].ano);
    }
    if (Array.isArray(body.indicadores) && body.indicadores[0]) {
      return toNum(body.indicadores[0].ano);
    }
    // payload comum de bulk
    if (Array.isArray(body) && body[0]) {
      return toNum(body[0].ano);
    }
    return toNum(request.qs && request.qs.ano);
  }
}

module.exports = PermissionService;
