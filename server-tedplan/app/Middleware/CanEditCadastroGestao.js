"use strict";

class CanEditCadastroGestao {
  async handle({ request, response }, next) {
    const service = request.permissionService;
    const flags = request.tedplanFlags;

    if (!service || !flags || !service.canEditCadastroGestao(flags)) {
      return response.status(403).json({
        error: "Sem permissão para editar cadastro/gestão do município",
      });
    }

    const idMunicipio = service.municipioDoRequest(request);
    if (idMunicipio != null && !service.sameMunicipio(flags, idMunicipio)) {
      return response.status(403).json({
        error: "Município fora do escopo do usuário",
      });
    }

    // Se não veio id_municipio no payload, força o município do usuário (não-admin geral)
    if (idMunicipio == null && !flags.adminGeral && flags.idMunicipio) {
      request._forcedMunicipio = flags.idMunicipio;
    }

    await next();
  }
}

module.exports = CanEditCadastroGestao;
