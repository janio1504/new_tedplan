'use strict'

const Database = use('Database')

function trim(value) {
  return value == null ? '' : String(value).trim()
}

function parseLista(raw) {
  let current = raw
  for (let i = 0; i < 2; i++) {
    if (typeof current !== 'string') break
    const texto = current.trim()
    if (!texto.startsWith('[') && !texto.startsWith('{')) break
    try {
      current = JSON.parse(texto)
    } catch (error) {
      break
    }
  }

  if (Array.isArray(current)) return current
  if (current && typeof current === 'object') return [current]
  return [raw]
}

function textoDeItem(item) {
  if (item == null) return ''
  if (typeof item === 'object') {
    return trim(item.descricao || item.value || item.valor || item.label || '')
  }
  return trim(item)
}

function formatarValor(tipo, valor, opcoes) {
  if (valor == null) return ''
  const bruto = trim(valor)
  if (!bruto || bruto === 'null' || bruto === 'undefined') return ''

  const type = trim(tipo).toLowerCase()
  const lista = opcoes || []

  if (type === 'checkbox') {
    if (bruto === 'false' || bruto === '[]') return ''

    const marcados = parseLista(bruto)
      .map((item) => {
        const texto = textoDeItem(item)
        if (!texto || texto === 'false') return ''
        if (texto === 'true') return ''
        const opcao = lista.find((op) => {
          return trim(op.descricao) === texto
            || trim(op.value) === texto
            || String(op.id_item_check_box) === texto
        })
        return opcao ? trim(opcao.descricao) || texto : texto
      })
      .filter(Boolean)

    if (marcados.length > 0) return marcados.join('\n')
    if (bruto === 'true') return 'Sim'
    return bruto
  }

  if (type === 'select') {
    const opcao = lista.find((op) => {
      return trim(op.value) === bruto || trim(op.descricao) === bruto
    })
    if (opcao) return trim(opcao.descricao) || trim(opcao.value) || bruto
    return bruto
  }

  if (type === 'date' && /^\d{4}-\d{2}-\d{2}/.test(bruto)) {
    const [ano, mes, dia] = bruto.slice(0, 10).split('-')
    return `${dia}/${mes}/${ano}`
  }

  return bruto
}

function compararNumero(a, b) {
  const na = a == null || a === '' ? 999999 : Number(a)
  const nb = b == null || b === '' ? 999999 : Number(b)
  return na - nb
}

function mapDocumento(row) {
  return {
    titulo: trim(row.titulo),
    ano: trim(row.ano),
    id_arquivo: row.id_arquivo || null,
    nome_arquivo: trim(row.nome_arquivo),
    tem_arquivo: Boolean(row.id_arquivo),
  }
}

class RelatorioGestaoRepository {
  async montar(idMunicipio, ano) {
    const db = Database.connection('tedplan_db')

    const municipio = await db
      .from('tedplan.municipios')
      .where('id_municipio', idMunicipio)
      .first()

    if (!municipio) return null

    const gestaoAssociada = await db
      .from('tedplan.gestao_associada')
      .where('id_municipio', idMunicipio)
      .orderBy('id', 'desc')
      .first()

    const saneamentoRural = await db
      .from('tedplan.saneamento_rural')
      .where('id_municipio', idMunicipio)
      .orderBy('id_saneamento_rural', 'desc')
      .first()

    const comunidades = await db
      .from('tedplan.comunidades_tradicionais')
      .where('id_municipio', idMunicipio)
      .orderBy('id_comunidades_tradicionais', 'desc')
      .first()

    const representantes = await db
      .from('tedplan.representante_servicos_ga')
      .where('id_municipio', idMunicipio)
      .orderBy('nome', 'asc')

    const politicas = await db.raw(
      `
      SELECT p.titulo, p.ano, p.id_arquivo, a.name AS nome_arquivo
      FROM tedplan.politica_municipal p
      LEFT JOIN tedplan.arquivos a ON a.id = p.id_arquivo
      WHERE p.id_municipio = ?
      ORDER BY p.id_politica_municipal DESC
      `,
      [idMunicipio]
    )

    const planos = await db.raw(
      `
      SELECT p.titulo, p.ano, p.id_arquivo, a.name AS nome_arquivo
      FROM tedplan.plano_municipal p
      LEFT JOIN tedplan.arquivos a ON a.id = p.id_arquivo
      WHERE p.id_municipio = ?
      ORDER BY p.id_plano_municipal DESC
      `,
      [idMunicipio]
    )

    const participacoes = await db.raw(
      `
      SELECT p.titulo, p.ano, p.id_arquivo, a.name AS nome_arquivo
      FROM tedplan.participacao_controle_social p
      LEFT JOIN tedplan.arquivos a ON a.id = p.id_arquivo
      WHERE p.id_municipio = ?
      ORDER BY p.id_participacao_controle_social DESC
      `,
      [idMunicipio]
    )

    const conselhos = await db.raw(
      `
      SELECT c.titulo, c.ano, c.operacao, c.id_arquivo, a.name AS nome_arquivo
      FROM tedplan.conselho_municipal_saneamento_basico c
      LEFT JOIN tedplan.arquivos a ON a.id = c.id_arquivo
      WHERE c.id_municipio = ?
      ORDER BY c.id_conselho_municipal_saneamento_basico DESC
      `,
      [idMunicipio]
    )

    const estrutura = await db.raw(
      `
      SELECT
        m.id_menu,
        m.titulo,
        m.ordem_menu,
        mi.id_menu_item,
        mi.nome_menu_item,
        mi.ordem_item_menu,
        i.id_indicador,
        i.codigo_indicador,
        i.nome_indicador,
        i.unidade_indicador,
        t.type AS tipo_campo,
        t.id_tipo_campo_indicador
      FROM tedplan.menu m
      LEFT JOIN tedplan.menu_item mi ON mi.id_menu = m.id_menu
      LEFT JOIN tedplan.indicador i
        ON i.id_menu_item = mi.id_menu_item
       AND (i.is_unidade IS NOT TRUE)
      LEFT JOIN tedplan.tipo_campo_indicador t
        ON t.id_indicador = i.id_indicador
      WHERE m.id_modulo = 1
        AND (m.id_eixo IS NULL OR m.id_eixo = 0)
      ORDER BY m.id_menu, mi.ordem_item_menu NULLS LAST, i.id_indicador
      `
    )

    const selectOptions = await db
      .from('tedplan.select_options')
      .select('id_tipo_campo_indicador', 'value', 'descricao', 'ordem_option')
      .orderBy('ordem_option', 'asc')

    const checkBoxes = await db
      .from('tedplan.item_check_box')
      .select('id_item_check_box', 'id_indicador', 'descricao')
      .orderBy('id_item_check_box', 'asc')

    let valoresQuery = db
      .from('tedplan.indicador_municipio')
      .where('id_municipio', idMunicipio)
      .whereNull('id_unidade')
      .select('codigo_indicador', 'valor_indicador', 'updated_at')
      .orderBy('updated_at', 'asc')

    if (ano) {
      valoresQuery = valoresQuery.where('ano', ano)
    }

    const valores = await valoresQuery

    const opcoesPorTipo = new Map()
    selectOptions.forEach((opcao) => {
      const chave = opcao.id_tipo_campo_indicador
      if (!opcoesPorTipo.has(chave)) opcoesPorTipo.set(chave, [])
      opcoesPorTipo.get(chave).push(opcao)
    })

    const checksPorIndicador = new Map()
    checkBoxes.forEach((item) => {
      if (!checksPorIndicador.has(item.id_indicador)) {
        checksPorIndicador.set(item.id_indicador, [])
      }
      checksPorIndicador.get(item.id_indicador).push(item)
    })

    const valorPorCodigo = new Map()
    valores.forEach((registro) => {
      valorPorCodigo.set(registro.codigo_indicador, registro.valor_indicador)
    })

    function valorExibicao(row) {
      const bruto = valorPorCodigo.get(row.codigo_indicador)
      const tipo = trim(row.tipo_campo).toLowerCase()
      const opcoes = tipo === 'checkbox'
        ? checksPorIndicador.get(row.id_indicador) || []
        : opcoesPorTipo.get(row.id_tipo_campo_indicador) || []
      return formatarValor(tipo, bruto, opcoes)
    }

    const menusMap = new Map()
    const linhas = estrutura.rows || estrutura
    linhas.forEach((row) => {
      if (!menusMap.has(row.id_menu)) {
        menusMap.set(row.id_menu, {
          id_menu: row.id_menu,
          titulo: trim(row.titulo),
          ordem_menu: row.ordem_menu,
          itens: new Map(),
        })
      }

      if (!row.id_menu_item) return
      const menu = menusMap.get(row.id_menu)
      if (!menu.itens.has(row.id_menu_item)) {
        menu.itens.set(row.id_menu_item, {
          id_menu_item: row.id_menu_item,
          nome: trim(row.nome_menu_item) || 'Indicadores',
          ordem: row.ordem_item_menu,
          indicadores: [],
          vistos: new Set(),
        })
      }

      if (!row.id_indicador) return
      const item = menu.itens.get(row.id_menu_item)
      if (item.vistos.has(row.id_indicador)) return
      item.vistos.add(row.id_indicador)
      item.indicadores.push({
        codigo: trim(row.codigo_indicador),
        descricao: trim(row.nome_indicador),
        unidade: trim(row.unidade_indicador),
        valor: valorExibicao(row),
      })
    })

    const menus = Array.from(menusMap.values())
      .sort((a, b) => {
        const porOrdem = compararNumero(a.ordem_menu, b.ordem_menu)
        if (porOrdem !== 0) return porOrdem
        return a.titulo.localeCompare(b.titulo, 'pt')
      })
      .map((menu) => ({
        id_menu: menu.id_menu,
        titulo: menu.titulo,
        itens: Array.from(menu.itens.values())
          .sort((a, b) => {
            const porOrdem = compararNumero(a.ordem, b.ordem)
            if (porOrdem !== 0) return porOrdem
            return a.nome.localeCompare(b.nome, 'pt')
          })
          .map((item) => ({
            id_menu_item: item.id_menu_item,
            nome: item.nome,
            indicadores: item.indicadores,
          })),
      }))

    return {
      ano,
      municipio: {
        id_municipio: municipio.id_municipio,
        nome: trim(municipio.nome),
      },
      gestao_associada: {
        nome: trim(gestaoAssociada && gestaoAssociada.nome),
        norma: trim(gestaoAssociada && gestaoAssociada.norma),
        saneamento_rural: trim(saneamentoRural && saneamentoRural.descricao),
        comunidades: trim(comunidades && comunidades.nomes_comunidades_beneficiadas),
        descricao_comunidades: trim(comunidades && comunidades.descricao),
      },
      representantes: (representantes || []).map((item) => ({
        nome: trim(item.nome),
        cargo: trim(item.cargo),
        telefone: trim(item.telefone),
        email: trim(item.email),
      })),
      politicas: (politicas.rows || politicas).map(mapDocumento),
      planos: (planos.rows || planos).map(mapDocumento),
      participacoes: (participacoes.rows || participacoes).map(mapDocumento),
      conselhos: (conselhos.rows || conselhos).map((row) => ({
        ...mapDocumento(row),
        operacao: trim(row.operacao),
      })),
      menus,
      aviso_arquivos:
        'Os anexos não são publicados por link aberto. O download fica restrito a usuários autenticados no módulo Gestão.',
    }
  }
}

module.exports = RelatorioGestaoRepository
