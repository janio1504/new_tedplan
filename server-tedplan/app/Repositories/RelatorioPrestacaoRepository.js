'use strict'

const Database = use('Database')

const ORDEM_EIXOS = [1, 3, 2, 4, 5]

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

class RelatorioPrestacaoRepository {
  async montar(idMunicipio, ano) {
    const db = Database.connection('tedplan_db')

    const municipio = await db
      .from('tedplan.municipios')
      .where('id_municipio', idMunicipio)
      .first()

    if (!municipio) return null

    const eixosDb = await db
      .from('tedplan.eixos')
      .select('id_eixo', 'nome')
      .orderBy('id_eixo', 'asc')

    const estrutura = await db.raw(`
      SELECT
        m.id_eixo,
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
      WHERE m.id_eixo IS NOT NULL
        AND lower(trim(m.titulo)) <> 'unidades'
      ORDER BY m.id_eixo, i.id_indicador
    `)

    const indicadoresUnidade = await db.raw(`
      SELECT
        i.id_indicador,
        i.codigo_indicador,
        i.nome_indicador,
        i.unidade_indicador,
        i.id_tipo_unidade,
        i.id_menu_item,
        t.type AS tipo_campo,
        t.id_tipo_campo_indicador,
        m.id_eixo AS eixo_menu,
        tu.id_eixo AS eixo_tipo
      FROM tedplan.indicador i
      LEFT JOIN tedplan.tipo_campo_indicador t ON t.id_indicador = i.id_indicador
      LEFT JOIN tedplan.menu_item mi ON mi.id_menu_item = i.id_menu_item
      LEFT JOIN tedplan.menu m ON m.id_menu = mi.id_menu
      LEFT JOIN tedplan.tipo_unidade tu ON tu.id_tipo_unidade = i.id_tipo_unidade
      WHERE i.is_unidade IS TRUE
      ORDER BY i.id_indicador
    `)

    const selectOptions = await db
      .from('tedplan.select_options')
      .select('id_tipo_campo_indicador', 'value', 'descricao', 'ordem_option')
      .orderBy('ordem_option', 'asc')

    const checkBoxes = await db
      .from('tedplan.item_check_box')
      .select('id_item_check_box', 'id_indicador', 'descricao')
      .orderBy('id_item_check_box', 'asc')

    const valores = await db
      .from('tedplan.indicador_municipio')
      .where('id_municipio', idMunicipio)
      .where('ano', ano)
      .select('codigo_indicador', 'id_unidade', 'valor_indicador', 'updated_at')
      .orderBy('updated_at', 'asc')

    const unidades = await db
      .from('tedplan.unidades as u')
      .leftJoin('tedplan.tipo_unidade as tu', 'tu.id_tipo_unidade', 'u.id_tipo_unidade')
      .where('u.id_municipio', idMunicipio)
      .select(
        'u.id_unidade',
        'u.nome_unidade',
        'u.id_eixo',
        'u.id_tipo_unidade',
        'tu.nome_tipo_unidade',
        'tu.id_eixo as eixo_tipo'
      )
      .orderBy('u.nome_unidade', 'asc')

    const tiposUnidade = await db
      .from('tedplan.tipo_unidade')
      .select('id_tipo_unidade', 'id_eixo', 'nome_tipo_unidade')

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

    const valorPorChave = new Map()
    valores.forEach((registro) => {
      const unidade = registro.id_unidade == null ? '' : String(registro.id_unidade)
      valorPorChave.set(`${registro.codigo_indicador}::${unidade}`, registro.valor_indicador)
    })

    const tipoPorId = new Map()
    tiposUnidade.forEach((tipo) => tipoPorId.set(Number(tipo.id_tipo_unidade), tipo))

    const linhasMenu = (estrutura.rows || estrutura)
    const linhasUnidade = (indicadoresUnidade.rows || indicadoresUnidade)

    function valorExibicao(indicador, idUnidade) {
      const unidade = idUnidade == null ? '' : String(idUnidade)
      const bruto = valorPorChave.get(`${indicador.codigo_indicador}::${unidade}`)
      const tipo = trim(indicador.tipo_campo).toLowerCase()
      const opcoes = tipo === 'checkbox'
        ? checksPorIndicador.get(indicador.id_indicador) || []
        : opcoesPorTipo.get(indicador.id_tipo_campo_indicador) || []

      return formatarValor(tipo, bruto, opcoes)
    }

    function paraIndicador(row, idUnidade) {
      return {
        id_indicador: row.id_indicador,
        codigo: trim(row.codigo_indicador),
        descricao: trim(row.nome_indicador),
        unidade: trim(row.unidade_indicador),
        valor: valorExibicao(row, idUnidade),
      }
    }

    const menusPorEixo = new Map()
    linhasMenu.forEach((row) => {
      const idEixo = Number(row.id_eixo)
      if (!menusPorEixo.has(idEixo)) menusPorEixo.set(idEixo, new Map())
      const menus = menusPorEixo.get(idEixo)

      if (!menus.has(row.id_menu)) {
        menus.set(row.id_menu, {
          id_menu: row.id_menu,
          titulo: trim(row.titulo),
          ordem_menu: row.ordem_menu,
          itens: new Map(),
        })
      }

      if (!row.id_menu_item) return
      const menu = menus.get(row.id_menu)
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
      item.indicadores.push(paraIndicador(row, null))
    })

    function indicadoresDaUnidade(idEixo, idTipo) {
      if (idTipo) {
        const tipo = tipoPorId.get(Number(idTipo))
        if (!tipo) return []
        if (tipo.id_eixo && Number(tipo.id_eixo) !== Number(idEixo)) return []
        return linhasUnidade.filter((row) => Number(row.id_tipo_unidade) === Number(idTipo))
      }

      return linhasUnidade.filter((row) => {
        const eixoMenu = row.eixo_menu == null ? null : Number(row.eixo_menu)
        const eixoTipo = row.eixo_tipo == null ? null : Number(row.eixo_tipo)
        if (eixoMenu === Number(idEixo)) return true
        return !row.id_menu_item && eixoTipo === Number(idEixo)
      })
    }

    const eixosOrdenados = eixosDb.slice().sort((a, b) => {
      const ia = ORDEM_EIXOS.indexOf(Number(a.id_eixo))
      const ib = ORDEM_EIXOS.indexOf(Number(b.id_eixo))
      return (ia === -1 ? 99 + Number(a.id_eixo) : ia) - (ib === -1 ? 99 + Number(b.id_eixo) : ib)
    })

    const eixos = eixosOrdenados.map((eixo) => {
      const idEixo = Number(eixo.id_eixo)
      const menusMap = menusPorEixo.get(idEixo) || new Map()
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

      const unidadesEixo = unidades
        .filter((unidade) => Number(unidade.id_eixo) === idEixo)
        .map((unidade) => {
          const vistos = new Set()
          const indicadores = []
          indicadoresDaUnidade(idEixo, unidade.id_tipo_unidade).forEach((row) => {
            if (vistos.has(row.id_indicador)) return
            vistos.add(row.id_indicador)
            indicadores.push(paraIndicador(row, unidade.id_unidade))
          })

          return {
            id_unidade: unidade.id_unidade,
            nome: trim(unidade.nome_unidade),
            tipo: trim(unidade.nome_tipo_unidade),
            indicadores,
          }
        })

      return {
        id_eixo: idEixo,
        nome: trim(eixo.nome),
        menus,
        unidades: unidadesEixo,
      }
    })

    return {
      ano,
      municipio: {
        id_municipio: municipio.id_municipio,
        nome: trim(municipio.nome),
      },
      eixos,
    }
  }
}

module.exports = RelatorioPrestacaoRepository
