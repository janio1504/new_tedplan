"use strict";

const File = use("App/Models/File");
const Imagem = use("App/Models/Imagem");
const Usuario = use("App/Models/Usuario");
const Helpers = use("Helpers");
const CustomException = use("App/Exceptions/CustomException");
const Fs = use("fs");
const ArquivoAcessoService = use("App/Services/ArquivoAcessoService");

class FileController {
  constructor() {
    this.arquivoAcessoService = new ArquivoAcessoService();
  }

  async _usuarioAutenticado(auth) {
    const authUser = await auth.getUser();
    const usuario = await Usuario.query()
      .where("id_usuario", authUser.id_usuario)
      .first();

    return usuario || authUser;
  }

  async _baixarArquivoAutenticado({ params, request, response, auth }) {
    try {
      const id = params.id || request.input("id");
      const idMunicipioInformado = request.input("id_municipio");

      if (!id) {
        return response.status(400).json({
          message: "ID do arquivo é obrigatório.",
        });
      }

      const usuario = await this._usuarioAutenticado(auth);
      const permitido = await this.arquivoAcessoService.usuarioPodeAcessarArquivo(
        usuario,
        id,
        idMunicipioInformado
      );

      if (!permitido) {
        return response.status(403).json({
          message: "Acesso negado ao arquivo solicitado.",
        });
      }

      const file = await File.findOrFail(id);
      const caminho = Helpers.tmpPath(`uploads/${file.file}`);

      if (!Fs.existsSync(caminho)) {
        return response.status(404).json({
          message: "Arquivo físico não encontrado.",
        });
      }

      response.header(
        "Content-Disposition",
        `attachment; filename="${(file.name || file.file || "arquivo").replace(/"/g, "")}"`
      );

      return response.download(caminho);
    } catch (error) {
      console.log(error);
      return new CustomException().handle(error, { response });
    }
  }

  async getPdf(ctx) {
    try {
      const { params, response, auth, request } = ctx;
      const id = params.id || request.input("id");

      if (!id) {
        return response.status(400).json({
          message: "ID do arquivo é obrigatório.",
        });
      }

      const usuario = await this._usuarioAutenticado(auth);
      const permitido = await this.arquivoAcessoService.usuarioPodeAcessarArquivo(
        usuario,
        id,
        request.input("id_municipio")
      );

      if (!permitido) {
        return response.status(403).json({
          message: "Acesso negado ao arquivo solicitado.",
        });
      }

      const file = await File.findOrFail(id);
      if (file.type !== "application/pdf" && file.subtype !== "pdf") {
        return response.status(400).json({
          message: "O arquivo não é um PDF.",
        });
      }

      const caminho = Helpers.tmpPath(`uploads/${file.file}`);
      if (!Fs.existsSync(caminho)) {
        return response.status(404).json({
          message: "Arquivo físico não encontrado.",
        });
      }

      response.header(
        "Content-Disposition",
        `attachment; filename="${(file.name || file.file || "arquivo.pdf").replace(/"/g, "")}"`
      );
      return response.download(caminho);
    } catch (error) {
      console.log(error);
      return new CustomException().handle(error, { response });
    }
  }

  async showFile(ctx) {
    return this._baixarArquivoAutenticado(ctx);
  }

  async download(ctx) {
    return this._baixarArquivoAutenticado(ctx);
  }

  async meta({ params, request, response, auth }) {
    try {
      const id = params.id || request.input("id");
      if (!id) {
        return response.status(400).json({ message: "ID do arquivo é obrigatório." });
      }

      const usuario = await this._usuarioAutenticado(auth);
      const permitido = await this.arquivoAcessoService.usuarioPodeAcessarArquivo(
        usuario,
        id,
        request.input("id_municipio")
      );

      if (!permitido) {
        return response.status(403).json({
          message: "Acesso negado ao arquivo solicitado.",
        });
      }

      const file = await File.findOrFail(id);
      return response.status(200).json({
        id: file.id,
        name: file.name,
        type: file.type,
        subtype: file.subtype,
      });
    } catch (error) {
      console.log(error);
      return new CustomException().handle(error, { response });
    }
  }

  async showImagem({ request, response }) {
    const { id } = request.all();

    try {
      if (id) {
        const imagem = await Imagem.findOrFail(id);
        return response.download(Helpers.tmpPath(`uploads/${imagem.file}`));
      }
    } catch (error) {
      return new CustomException().handle(error, { response });
    }
  }

  async show({ request, response }) {
    const { id_galeria } = request.all();

    try {
      if (id_galeria) {
        const imagens = await Imagem.query()
          .from("tedplan.imagens")
          .where("id_galeria", id_galeria)
          .fetch();
        return imagens.toJSON();
      }
    } catch (error) {
      return new CustomException().handle(error, { response });
    }
  }

  async store({ request, response }) {
    try {
      const { id_usuario } = request.all();
      if (!request.file("file")) return;

      const upload = request.file("file", { size: "2mb" });
      const fileName = `${Date.now()}.${upload.subtype}`;
      await upload.move(Helpers.tmpPath("uploads"), {
        name: fileName,
      });

      if (!upload.moved()) {
        throw upload.error;
      }

      const file = await File.create({
        id_usuario: id_usuario,
        file: fileName,
        name: upload.clientName,
        type: upload.type,
        subtype: upload.subtype,
      });

      return file;
    } catch (error) {
      return new CustomException().handle(error, { response });
    }
  }

  async destroy({ request }) {
    try {
      const { id_arquivo } = request.all();

      const file = await File.findBy("id", id_arquivo);
      if (file) {
        Fs.unlinkSync(Helpers.tmpPath(`uploads/${file.file}`));
        file.delete();
      }
    } catch (error) {
      console.log(error);
    }
  }

  async destroyImagem({ request }) {
    try {
      const { id_imagem } = request.all();

      const file = await Imagem.findBy("id", id_imagem);
      if (file) {
        Fs.unlinkSync(Helpers.tmpPath(`uploads/${file.file}`));
        file.delete();
      }
    } catch (error) {
      console.log(error);
    }
  }

  async updateImagem() {}
}

module.exports = FileController;
