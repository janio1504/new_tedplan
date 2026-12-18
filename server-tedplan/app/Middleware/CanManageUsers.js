"use strict";

class CanManageUsers {
  async handle({ request, response }, next) {
    const service = request.permissionService;
    const flags = request.tedplanFlags;

    if (!service || !flags || !service.canManageUsers(flags)) {
      return response.status(403).json({
        error: "Sem permissão para gerenciar usuários",
      });
    }

    // Admin plataforma: só próprio município
    if (!flags.adminGeral) {
      const body = request.all();
      const idMunicipioAlvo =
        service.municipioDoRequest(request) ||
        (body.id_municipio != null ? Number(body.id_municipio) : null);

      if (idMunicipioAlvo != null && !service.sameMunicipio(flags, idMunicipioAlvo)) {
        return response.status(403).json({
          error: "Só é permitido gerenciar usuários do próprio município",
        });
      }

      // Força município do admin nas criações sem id
      if (idMunicipioAlvo == null && flags.idMunicipio) {
        request._forcedMunicipio = flags.idMunicipio;
      }
    }

    await next();
  }
}

module.exports = CanManageUsers;
