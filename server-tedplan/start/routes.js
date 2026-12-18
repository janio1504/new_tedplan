"use strict";

const { RouteResource } = require("@adonisjs/framework/src/Route/Manager");

/** @type {typeof import('@adonisjs/framework/src/Route/Manager')} */

const Route = use("Route");

Route.post("login", "SessionController.store");

Route.delete("deletePublicacao", "PublicacaoController.destroy");
Route.post("addPublicacao", "PublicacaoController.store");
Route.post("updatePublicacao", "PublicacaoController.update");
Route.post("updateImagemPublicacao", "PublicacaoController.updateImagem");
Route.get("listTipoPublicacao", "PublicacaoController.listTipoPublicacao");
Route.get("getPublicacoes", "PublicacaoController.index");
Route.get("getPublicacao", "PublicacaoController.getPublicacao");
Route.get("getPorFiltroPublicacoes", "PublicacaoController.buscaPorFiltro");
Route.get("getEixos", "EixoController.index");
Route.get("getCategorias", "CategoriaController.index");
Route.get("getMunicipios", "MunicipioController.index");
Route.get("getMunicipio", "MunicipioController.getMunicipio");
// moved to auth group: Route.post("addMunicipio", "MunicipioController.store");
Route.get("getEscalas", "EscalaController.index");

Route.get("getImagem", "FileController.showImagem");
Route.get("getImagens", "FileController.show");
Route.delete("deleteImagem", "FileController.destroyImagem");

Route.get("getGalerias", "GaleriaController.index");
Route.post("getPorFiltroGaleria", "GaleriaController.getGaleriaPorFiltro");
Route.get("getGaleria/:id", "GaleriaController.show");
Route.put("updateGaleria/:id", "GaleriaController.update");

Route.get("getManual", "ManualController.getManual");
Route.get("getManuais", "ManualController.index");
Route.post("addManual", "ManualController.store");
Route.delete("deleteManual", "ManualController.destroy");
Route.post("updateManual", "ManualController.update");
Route.post("updateImagemManual", "ManualController.updateImagem");

// moved to canEditCadastroGestao: add/update RepresentanteServicos
Route.get(
  "getRepresentantesServicos",
  "GestaoIndicadoresController.getRepresentantesServicos"
);

Route.get(
  "get-all-presidencia-conselho-municipal/:id",
  "GestaoIndicadoresController.getAllPresidenciaConselhoMunicipal"
);
// moved to canEditCadastroGestao: presidencia conselho municipal writes
Route.get(
  "get-presidencia-conselho-municipal/:id",
  "GestaoIndicadoresController.getPresidenciaConselhoMunicipal"
);

Route.get(
  "get-conselhos-municipais/:id",
  "GestaoIndicadoresController.getConselhosMunicipais"
);
// moved to canEditCadastroGestao: conselho municipal writes
Route.get(
  "get-conselho-municipal/:id",
  "GestaoIndicadoresController.getConselhoMunicipal"
);

// moved to auth group
// Route.delete(
//   "remover-representante",
//   "GestaoIndicadoresController.destroyRepresentante"
// );
// moved to auth group: Route.delete("remover-politica", "GestaoIndicadoresController.destroyPolitica");
// moved to auth group: Route.delete("remover-plano", "GestaoIndicadoresController.destroyPlano");
// moved to auth group
// Route.delete(
//   "remover-participacao",
//   "GestaoIndicadoresController.destroyParticipacao"
// );
// moved to auth group: Route.post("addGestaoIndicadores", "GestaoIndicadoresController.store");
Route.get("getGestao", "GestaoIndicadoresController.getGestaoAssociada");
Route.get("getPlanos", "GestaoIndicadoresController.getPlanos");
Route.get("getPoliticas", "GestaoIndicadoresController.getPoliticas");
// moved to auth group: Route.put("updatePoliticaMunicipal", "GestaoIndicadoresController.store");
Route.get(
  "getParticipacaoControleSocial",
  "GestaoIndicadoresController.getParticipacaoCS"
);
// moved to auth group: Route.post("addFinanceiro", "FinanceiroController.store");
// moved to auth group: Route.post("addDadosFinanceiros", "FinanceiroController.store");

// moved to auth group: Route.post("addPsResiduosColeta", "PsResiduosColetaController.store");
Route.post("get-ps-residuos-coleta", "PsResiduosColetaController.getRsc");
Route.post(
  "get-ps-residuos-coleta-por-ano",
  "PsResiduosColetaController.getRscPorAno"
);

// moved to auth group: Route.post("create-unidade-rsc", "PsResiduosColetaController.createUnidadeRsc");
Route.post("list-unidades-rsc", "PsResiduosColetaController.getUnidadesRsc");
// moved to auth group
// Route.delete(
//   "remover-unidade-rsc",
//   "PsResiduosColetaController.removerUnidadeRsc"
// );

// moved to auth group: Route.post("create-unidade-rss", "PsResiduosColetaController.createUnidadeRss");
Route.post("list-unidades-rss", "PsResiduosColetaController.getUnidadesRss");
// moved to auth group
// Route.delete(
//   "remover-unidade-rss",
//   "PsResiduosColetaController.removerUnidadeRss"
// );

// moved to auth group
// Route.post(
//   "create-cooperativa-catadores",
//   "PsResiduosColetaController.createCooperativaCatadores"
// );
Route.post(
  "list-cooperativas-catadores",
  "PsResiduosColetaController.getCooperativasCatadores"
);
// moved to auth group
// Route.delete(
//   "delete-cooperativa-catadores",
//   "PsResiduosColetaController.destroyCAC"
// );

// moved to auth group
// Route.post(
//   "create-unidade-processamento",
//   "PsResiduosUnidadeController.createUnidadeProcessamento"
// );
// moved to auth group
// Route.post(
//   "create-dados-unidade-processamento",
//   "PsResiduosUnidadeController.createDadosUnidadeProcessamento"
// );
Route.post(
  "list-unidades-processamento",
  "PsResiduosUnidadeController.getUnidadesProcessamento"
);
Route.post(
  "list-unidades-processamento-por-tipo",
  "PsResiduosUnidadeController.getUnidadesProcessamento"
);
Route.post(
  "get-unidade-processamento",
  "PsResiduosUnidadeController.getUnidadeProcessamento"
);
Route.post(
  "get-dados-unidade-processamento",
  "PsResiduosUnidadeController.getDadosUnidadeProcessamento"
);
Route.post(
  "get-residuos-unidades-processamento",
  "PsResiduosUnidadeController.getResiduosUnidadesProcessamento"
);
// moved to auth group
// Route.delete(
//   "detete-unidade-processamento/:id",
//   "PsResiduosUnidadeController.destroy"
// );

// moved to auth group: Route.post("create-geral", "GeralController.store");
Route.post("get-geral", "GeralController.getDadosGerais");
Route.post("get-geral-por-ano", "GeralController.getDadosGeraisAno");

// moved to auth group: Route.post("create-agua", "AguaController.createAgua");
Route.post("get-agua", "AguaController.getAgua");
Route.post("get-agua-por-ano", "AguaController.getAguaAno");

// moved to auth group: Route.post("create-balanco", "BalancoController.createBalanco");
Route.post("get-balanco", "BalancoController.getBalanco");
Route.post("get-balanco-por-ano", "BalancoController.getBalancoPorAno");

// moved to auth group: Route.post("create-drenagem", "DrenagemController.createDrenagem");
Route.post("get-drenagem", "DrenagemController.getDrenagem");
Route.post("get-drenagem-por-ano", "DrenagemController.getDrenagemPorAno");

// moved to auth group: Route.post("create-qualidade", "QualidadeController.createQualidade");
Route.post("get-qualidade", "QualidadeController.getQualidade");

// moved to auth group: Route.post("create-esgoto", "EsgotoController.createEsgoto");
Route.post("get-esgoto", "EsgotoController.getEsgoto");
Route.post("get-esgoto-por-ano", "EsgotoController.getEsgotoPorAno");

// moved to auth group: Route.post("create-tarifa", "TarifaController.createTarifa");
Route.post("get-tarifa", "TarifaController.getTarifa");

Route.get(
  "get-concessionaria/:id",
  "ConcessionariaController.getConcessionaria"
);
Route.post(
  "get-concessionarias",
  "ConcessionariaController.getConcessionarias"
);
// moved to auth group: Route.post("create-concessionaria", "ConcessionariaController.store");

// moved to auth group
// Route.post(
//   "create-residuos-recebidos",
//   "PsQuantResiduosRecebidoController.createResiduosRecebidos"
// );
Route.post(
  "list-residuos-recebidos",
  "PsQuantResiduosRecebidoController.getResiduosRecebidos"
);

// moved to auth group: Route.post("addPsFinanceiro", "PsFinanceiroController.store");
Route.post("get-ps-financeiro", "PsFinanceiroController.getDadosFinanceiros");
Route.post(
  "get-ps-financeiro-por-ano",
  "PsFinanceiroController.getDadosFinanceirosPorAno"
);

Route.get("getUsuario", "UsuariosController.getUsuario");
Route.get(
  "get-editor-simisab-por-ano/:id",
  "UsuariosController.getEditorSimisabPorAno"
);

// moved to auth group
// Route.post(
//   "create-editor-simisab-por-ano",
//   "UsuariosController.createEditorSimisabPorAno"
// );

Route.post(
  "create-descricao-indicador",
  "IndicadorController.createDescricaoIndicador"
);
Route.get("get-indicador/:id", "IndicadorController.getIndicador");
Route.post(
  "get-indicador-por-codigo",
  "IndicadorController.getIndicadorPorCodigo"
);
Route.get("get-indicadores", "IndicadorController.getIndicadores");
Route.put("update-descricao-indicador", "IndicadorController.updateIndicador");
Route.delete(
  "delete-descricao-indicador/:id",
  "IndicadorController.deleteIndicador"
);

Route.get("get-por-codigos", "IndicadorMunicipioController.getIndicadoresByCodigos");
Route.post("get-por-codigos", "IndicadorMunicipioController.getIndicadoresByCodigos");

Route.get("getNormas", "NormaController.index");
Route.get("getNorma", "NormaController.getNorma");
Route.get("getPorFiltroNormas", "NormaController.buscaPorFiltro");
Route.get("listTipoNorma", "NormaController.listTipoNormas");

Route.get("codigo-snis", "CodigoSnisController.getAll");
Route.get("codigo-snis/:id", "CodigoSnisController.getById");
Route.post("codigo-snis", "CodigoSnisController.create");
Route.put("codigo-snis/:id", "CodigoSnisController.update");
Route.delete("codigo-snis/:id", "CodigoSnisController.delete");

Route.get(
  "get-responsaveis-simisab/:id",
  "UsuariosController.getResponsaveisSimisab"
);

// Rotas autenticadas ------------------------------- //
Route.group(() => {
  Route.post("addPost", "PostsController.store");
  Route.get("getPosts", "PostsController.index");
  Route.post("updateImagemPost", "PostsController.updateImagem");
  Route.post("updatePost", "PostsController.update");
  Route.get("getPost", "PostsController.show");
  Route.delete("deletePost", "PostsController.destroy");

  Route.post("addUsuario", "UsuariosController.store").middleware(["loadPermission", "canManageUsers"]);
  Route.delete("removerUsuario", "UsuariosController.destroyUsuario").middleware(["loadPermission", "canManageUsers"]);
  Route.get("getUsuarios", "UsuariosController.index").middleware(["loadPermission", "canManageUsers"]);
  Route.get("getTipoUsuario", "UsuariosController.getTipoUsuario");
  Route.get("getSistemas", "UsuariosController.getSistemas");
  Route.post("updatePermissoes", "UsuariosController.updatePermissoesUsuario").middleware(["loadPermission", "canManageUsers"]);
  Route.get("listGalerias", "GaleriaController.index");

  Route.get("get-permissoes", "UsuariosController.getPermissoes");

  Route.post("addImagensGaleria", "GaleriaController.storeImagens");

  Route.get("getStatus", "ArquivoOndriveController.indexStatus");
  Route.get("getTipoArquivo", "ArquivoOndriveController.indexTipoArquivo");
  Route.get("getArquivosOndrive", "ArquivoOndriveController.index");
  Route.post("addArquivoOndrive", "ArquivoOndriveController.store");

  Route.get("getPermissaoSistema", "UsuariosController.getPermissaoSistema");

  Route.post("addNorma", "NormaController.store");
  Route.post("updateNorma", "NormaController.update");
  Route.post("updateImagemNorma", "NormaController.updateImagem");
  Route.delete("deleteNorma", "NormaController.destroy");

  Route.post("addFile", "FileController.store");
  Route.post("addGaleria", "GaleriaController.store");
  Route.delete("deleteGaleria", "GaleriaController.destroy");

  // Rotas para Menu
  Route.get("menus", "MenuController.index");
  Route.get("menus/:id", "MenuController.show");
  Route.post("menus", "MenuController.store");
  Route.put("menus/:id", "MenuController.update");
  Route.delete("menus/:id", "MenuController.destroy");
  Route.get("menus/modulo/:id_modulo", "MenuController.getMenusByModulo");
  Route.get("menus/eixo/:id_eixo", "MenuController.getMenusByEixo");
  Route.get("menus/search", "MenuController.search");

  // Rotas para MenuItem
  Route.get("menu-items", "MenuItemController.index");
  Route.get("menu-items/:id", "MenuItemController.show");
  Route.post("menu-items", "MenuItemController.store");
  Route.put("menu-items/:id", "MenuItemController.update");
  Route.delete("menu-items/:id", "MenuItemController.destroy");
  Route.get("menu-items/menu/:id_menu", "MenuItemController.getMenuItemsByMenu");
  Route.get("menu-items/search", "MenuItemController.search");

  // Rotas para TipoCampoIndicador
  Route.get("tipos-campo", "TipoCampoIndicadorController.index");
  Route.get("tipos-campo/:id", "TipoCampoIndicadorController.show");
  Route.post("tipos-campo", "TipoCampoIndicadorController.store");
  Route.put("tipos-campo/:id", "TipoCampoIndicadorController.update");
  Route.delete("tipos-campo/:id", "TipoCampoIndicadorController.destroy");
  Route.get("tipos-campo/ativos", "TipoCampoIndicadorController.getTiposAtivos");
  Route.get("tipos-campo/tipo/:tipo", "TipoCampoIndicadorController.getTiposPorTipo");
  Route.get("tipos-campo/indicador/:indicadorId", "TipoCampoIndicadorController.getTiposPorIndicador");
  Route.delete("tipos-campo/indicador/:indicadorId", "TipoCampoIndicadorController.deleteTiposPorIndicador");
  Route.patch("tipos-campo/:id/toggle-status", "TipoCampoIndicadorController.toggleStatus");
  Route.get("tipos-campo/search", "TipoCampoIndicadorController.search");

  // Rotas para SelectOptions
  Route.get("select-options", "SelectOptionController.index");
  Route.get("select-options/:id", "SelectOptionController.show");
  Route.post("select-options", "SelectOptionController.store");
  Route.put("select-options/:id", "SelectOptionController.update");
  Route.delete("select-options/:id", "SelectOptionController.destroy");
  Route.get("select-options/tipo-campo/:tipoCampoId", "SelectOptionController.getOptionsByTipoCampo");
  Route.delete("select-options/tipo-campo/:tipoCampoId", "SelectOptionController.deleteOptionsByTipoCampo");

  // Rotas para ItemCheckBox
  Route.get("item-check-box", "ItemCheckBoxController.index");
  Route.post("item-check-box", "ItemCheckBoxController.store");
  Route.get("item-check-box/indicador/:indicadorId", "ItemCheckBoxController.getItemsByIndicador");
  Route.delete("item-check-box/indicador/:indicadorId", "ItemCheckBoxController.deleteItemsByIndicador");
  Route.get("item-check-box/:id", "ItemCheckBoxController.show");
  Route.put("item-check-box/:id", "ItemCheckBoxController.update");
  Route.delete("item-check-box/:id", "ItemCheckBoxController.destroy");

  // Rotas para PrestadoresServicos
  Route.get("prestadores-servicos", "PrestadoresServicosController.getPrestadoresServicos");

  // Rotas para IndicadorNovo
  Route.get("indicadores-novo", "IndicadorNovoController.index");
  Route.get("indicadores-novo/:id", "IndicadorNovoController.show");
  Route.post("indicadores-novo", "IndicadorNovoController.store");
  Route.put("indicadores-novo/:id", "IndicadorNovoController.update");
  Route.delete("indicadores-novo/:id", "IndicadorNovoController.destroy");
  Route.get("indicadores-novo/menu-item/:id_menu_item", "IndicadorNovoController.getIndicadoresByMenuItem");
  Route.get("indicadores-novo/grupo/:grupo", "IndicadorNovoController.getIndicadoresByGrupo");
  Route.get("indicadores-novo/codigo/:codigo", "IndicadorNovoController.getIndicadorByCodigo");
  Route.get("indicadores-novo/search", "IndicadorNovoController.search");
  Route.get("indicadores-novo/eixo-unidade/:id_eixo", "IndicadorNovoController.getIndicadoresByEixoAndUnidade");

  // Rotas para IndicadorMunicipio
  Route.get("indicadores-municipio", "IndicadorMunicipioController.index");
  Route.get("indicadores-municipio/:id", "IndicadorMunicipioController.show");
  // writes de indicadores-municipio: grupo canEditPrestacao
  Route.get("indicadores-municipio/municipio/:id_municipio", "IndicadorMunicipioController.getIndicadoresByMunicipio");
  Route.get("indicadores-municipio/indicador/:id_indicador", "IndicadorMunicipioController.getIndicadoresByIndicador");
  Route.get("indicadores-municipio/ano/:ano", "IndicadorMunicipioController.getIndicadoresByAno");
  Route.get("indicadores-municipio/buscar", "IndicadorMunicipioController.getIndicadorByCodigoMunicipioAno");
  Route.get("menus", "MenuController.index");
  Route.get("menus/:id", "MenuController.show");
  Route.post("menus", "MenuController.store");
  Route.put("menus/:id", "MenuController.update");
  Route.delete("menus/:id", "MenuController.destroy");
  Route.get("menus/modulo/:id_modulo", "MenuController.getMenusByModulo");
  Route.get("menus/eixo/:id_eixo", "MenuController.getMenusByEixo");
  Route.get("menus/search", "MenuController.search");

  // Rotas para Unidades
  Route.get("unidades", "UnidadeController.index");
  Route.get("unidades/:id", "UnidadeController.show");
  // writes de unidades: grupo canEditPrestacao
  Route.get("unidades/tipo/:id_tipo_unidade", "UnidadeController.getUnidadesByTipo");
  Route.get("unidades/eixo/:id_eixo", "UnidadeController.getUnidadesByEixo");
  Route.get("unidades/municipio/:id_municipio", "UnidadeController.getUnidadesByMunicipio");
  Route.get("unidades/search", "UnidadeController.search");

  // Rotas para TipoUnidade
  Route.get("tipo-unidade", "TipoUnidadeController.index");
  Route.get("tipo-unidade/:id", "TipoUnidadeController.show");
  Route.post("tipo-unidade", "TipoUnidadeController.store");
  Route.put("tipo-unidade/:id", "TipoUnidadeController.update");
  Route.delete("tipo-unidade/:id", "TipoUnidadeController.destroy");
  Route.get("tipo-unidade/search", "TipoUnidadeController.search");
  Route.get("tipo-unidade/eixo/:id_eixo", "TipoUnidadeController.getTiposUnidadeByEixo");

  Route.get("relatorio/prestacao-servicos", "RelatorioPrestacaoController.show");
  Route.get("relatorio/gestao", "RelatorioGestaoController.show");
  Route.get("relatorio/cadastro", "RelatorioCadastroController.show");

  // Download de arquivos protegido: exige autenticação e vínculo com o município
  Route.get("pdf/:id", "FileController.getPdf");
  Route.get("getFile", "FileController.showFile");
  Route.get("arquivos/:id/download", "FileController.download");
  Route.get("arquivos/:id/meta", "FileController.meta");

}).middleware(["auth"]);


// --- SIMISAB writes: cadastro / gestão / financeiro ---
Route.group(() => {
  Route.post("addMunicipio", "MunicipioController.store");
  Route.post("addGestaoIndicadores", "GestaoIndicadoresController.store");
  Route.put("updatePoliticaMunicipal", "GestaoIndicadoresController.store");
  Route.delete("remover-representante", "GestaoIndicadoresController.destroyRepresentante");
  Route.delete("remover-politica", "GestaoIndicadoresController.destroyPolitica");
  Route.delete("remover-plano", "GestaoIndicadoresController.destroyPlano");
  Route.delete("remover-participacao", "GestaoIndicadoresController.destroyParticipacao");
  Route.post("addRepresentanteServicos", "GestaoIndicadoresController.addRepresentanteServicos");
  Route.put("updateRepresentanteServicos", "GestaoIndicadoresController.addRepresentanteServicos");
  Route.post("create-presidencia-conselho-municipal", "GestaoIndicadoresController.addPresidenciaConselhoMunicipal");
  Route.put("update-presidencia-conselho-municipal", "GestaoIndicadoresController.updatePresidenciaConselhoMunicipal");
  Route.delete("delete-presidencia-conselho-municipal/:id", "GestaoIndicadoresController.destroyPresidenciaConselhoMunicipal");
  Route.post("create-conselho-municipal", "GestaoIndicadoresController.addConselhoMunicipal");
  Route.put("update-conselho-municipal", "GestaoIndicadoresController.updateConselhoMunicipal");
  Route.delete("delete-conselho-municipal/:id", "GestaoIndicadoresController.destroyConselhoMunicipal");
  Route.post("addFinanceiro", "FinanceiroController.store");
  Route.post("addDadosFinanceiros", "FinanceiroController.store");
  Route.post("create-concessionaria", "ConcessionariaController.store");
}).middleware(["auth", "loadPermission", "canEditCadastroGestao"]);

// --- SIMISAB writes: prestação de serviços / indicadores por eixo ---
Route.group(() => {
  Route.post("create-geral", "GeralController.store");
  Route.post("create-agua", "AguaController.createAgua");
  Route.post("create-balanco", "BalancoController.createBalanco");
  Route.post("create-drenagem", "DrenagemController.createDrenagem");
  Route.post("create-qualidade", "QualidadeController.createQualidade");
  Route.post("create-esgoto", "EsgotoController.createEsgoto");
  Route.post("create-tarifa", "TarifaController.createTarifa");
  Route.post("addPsResiduosColeta", "PsResiduosColetaController.store");
  Route.post("create-unidade-rsc", "PsResiduosColetaController.createUnidadeRsc");
  Route.delete("remover-unidade-rsc", "PsResiduosColetaController.removerUnidadeRsc");
  Route.post("create-unidade-rss", "PsResiduosColetaController.createUnidadeRss");
  Route.delete("remover-unidade-rss", "PsResiduosColetaController.removerUnidadeRss");
  Route.post("create-cooperativa-catadores", "PsResiduosColetaController.createCooperativaCatadores");
  Route.delete("delete-cooperativa-catadores", "PsResiduosColetaController.destroyCAC");
  Route.post("create-unidade-processamento", "PsResiduosUnidadeController.createUnidadeProcessamento");
  Route.post("create-dados-unidade-processamento", "PsResiduosUnidadeController.createDadosUnidadeProcessamento");
  Route.delete("detete-unidade-processamento/:id", "PsResiduosUnidadeController.destroy");
  Route.post("create-residuos-recebidos", "PsQuantResiduosRecebidoController.createResiduosRecebidos");
  Route.post("addPsFinanceiro", "PsFinanceiroController.store");
  Route.post("unidades", "UnidadeController.store");
  Route.put("unidades/:id", "UnidadeController.update");
  Route.delete("unidades/:id", "UnidadeController.destroy");
}).middleware(["auth", "loadPermission", "canEditPrestacao"]);

// indicadores-municipio: Cadastro OU Prestação (revisor só no ano liberado)
Route.group(() => {
  Route.post("indicadores-municipio", "IndicadorMunicipioController.store");
  Route.put("indicadores-municipio/:id", "IndicadorMunicipioController.update");
  Route.delete("indicadores-municipio/:id", "IndicadorMunicipioController.destroy");
  Route.post("indicadores-municipio/bulk-insert", "IndicadorMunicipioController.bulkInsert");
  Route.put("indicadores-municipio/bulk-update", "IndicadorMunicipioController.bulkUpdate");
}).middleware(["auth", "loadPermission", "canWriteIndicadoresMunicipio"]);

// --- liberação anual de revisor / gestão de editor_simisab_por_ano ---
Route.group(() => {
  Route.post("create-editor-simisab-por-ano", "UsuariosController.createEditorSimisabPorAno");
}).middleware(["auth", "loadPermission", "canManageUsers"]);

