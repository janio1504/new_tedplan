"use strict";

const PermissionService = use("App/Services/PermissionService");

class LoadPermission {
  async handle({ auth, request, response }, next) {
    try {
      const user = await auth.getUser();
      if (!user || !user.id_usuario) {
        return response.status(401).json({ error: "Não autenticado" });
      }

      const service = new PermissionService();
      const usuario = await service.getUsuarioComPermissao(user.id_usuario);
      if (!usuario || usuario.ativo === false) {
        return response.status(401).json({ error: "Usuário inativo ou sem permissão" });
      }

      const editorPorAno = await service.getEditorSimisabPorAno(user.id_usuario);
      const flags = service.buildFlags(usuario, editorPorAno);

      request.tedplanUser = usuario;
      request.tedplanFlags = flags;
      request.permissionService = service;
    } catch (error) {
      return response.status(401).json({ error: "Não autenticado" });
    }

    await next();
  }
}

module.exports = LoadPermission;
