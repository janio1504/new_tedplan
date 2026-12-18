"use strict";

class CanEditPrestacao {
  async handle({ request, response }, next) {
    const service = request.permissionService;
    const flags = request.tedplanFlags;

    if (!service || !flags) {
      return response.status(403).json({ error: "Sem permissão" });
    }

    const ano = service.anoDoRequest(request);
    if (!service.canEditPrestacao(flags, ano)) {
      return response.status(403).json({
        error: flags.isRevisor
          ? "Revisor só pode editar o ano liberado em editor_simisab_por_ano"
          : "Sem permissão para editar prestação de serviços",
      });
    }

    const idMunicipio = service.municipioDoRequest(request);
    if (idMunicipio != null && !service.sameMunicipio(flags, idMunicipio)) {
      return response.status(403).json({
        error: "Município fora do escopo do usuário",
      });
    }

    await next();
  }
}

module.exports = CanEditPrestacao;
