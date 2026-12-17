'use strict'

const RelatorioCadastroRepository = use('App/Repositories/RelatorioCadastroRepository')

class RelatorioCadastroController {
  constructor() {
    this.relatorioRepository = new RelatorioCadastroRepository()
  }

  async show({ request, response }) {
    try {
      const { id_municipio, ano } = request.get()
      const idMunicipio = parseInt(id_municipio, 10)
      const anoRef = ano ? parseInt(ano, 10) : new Date().getFullYear()

      if (!idMunicipio) {
        return response.status(400).json({ error: 'ID do município é obrigatório' })
      }

      const relatorio = await this.relatorioRepository.montar(idMunicipio, anoRef)

      if (!relatorio) {
        return response.status(404).json({ error: 'Município não encontrado' })
      }

      return response.status(200).json(relatorio)
    } catch (error) {
      console.log(error)
      return response.status(500).json({ error: 'Erro interno do servidor' })
    }
  }
}

module.exports = RelatorioCadastroController
