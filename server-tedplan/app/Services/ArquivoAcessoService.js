'use strict'

const Database = use('Database')

class ArquivoAcessoService {
  async arquivoPertenceAoMunicipio(idArquivo, idMunicipio) {
    if (!idArquivo || !idMunicipio) return false

    const db = Database.connection('tedplan_db')
    const id = Number(idArquivo)
    const municipio = Number(idMunicipio)

    const vinculos = await db.raw(
      `
      SELECT 1 AS ok FROM tedplan.politica_municipal
      WHERE id_arquivo = ? AND id_municipio = ?
      UNION ALL
      SELECT 1 FROM tedplan.plano_municipal
      WHERE id_arquivo = ? AND id_municipio = ?
      UNION ALL
      SELECT 1 FROM tedplan.participacao_controle_social
      WHERE id_arquivo = ? AND id_municipio = ?
      UNION ALL
      SELECT 1 FROM tedplan.conselho_municipal_saneamento_basico
      WHERE id_arquivo = ? AND id_municipio = ?
      UNION ALL
      SELECT 1 FROM tedplan.arquivo_politica_municipal
      WHERE id_arquivo::text = ?::text AND id_municipio = ?
      LIMIT 1
      `,
      [id, municipio, id, municipio, id, municipio, id, municipio, String(id), municipio]
    )

    const rows = vinculos.rows || vinculos
    return Array.isArray(rows) && rows.length > 0
  }

  async usuarioPodeAcessarArquivo(usuario, idArquivo, idMunicipioInformado) {
    if (!usuario || !idArquivo) return false

    const idMunicipio = idMunicipioInformado || usuario.id_municipio
    if (!idMunicipio) return false

    // Usuário comum só acessa arquivos do próprio município.
    if (
      usuario.id_municipio &&
      Number(usuario.id_municipio) !== Number(idMunicipio) &&
      Number(usuario.id_tipo_usuario) !== 1
    ) {
      return false
    }

    return this.arquivoPertenceAoMunicipio(idArquivo, idMunicipio)
  }
}

module.exports = ArquivoAcessoService
