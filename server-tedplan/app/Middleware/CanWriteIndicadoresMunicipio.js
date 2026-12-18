"use strict";

/**
 * Writes em indicadores-municipio servem Cadastro e Prestação.
 * - Cadastro/Gestão: admin/editor (não revisor/supervisor)
 * - Prestação: também revisor no ano liberado
 */
class CanWriteIndicadoresMunicipio {
  async handle({ request, response }, next) {
    const service = request.permissionService;
    const flags = request.tedplanFlags;

    if (!service || !flags) {
      return response.status(403).json({ error: "Sem permissão" });
    }

    const ano = service.anoDoRequest(request);
    const podeCadastro = service.canEditCadastroGestao(flags);
    const podePrestacao = service.canEditPrestacao(flags, ano);

    if (!podeCadastro && !podePrestacao) {
      return response.status(403).json({
        error: flags.isRevisor
          ? "Revisor só pode gravar indicadores no ano liberado (Prestação de Serviços)"
          : "Sem permissão para gravar indicadores do município",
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

module.exports = CanWriteIndicadoresMunicipio;
