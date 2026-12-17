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

function mapPrestador(row) {
  if (!row) {
    return {
      setor_responsavel: '',
      abrangencia: '',
      natureza_juridica: '',
      cnpj: '',
      telefone: '',
      cep: '',
      endereco: '',
      numero: '',
      bairro: '',
      responsavel: '',
      cargo: '',
      email: '',
    }
  }

  return {
    setor_responsavel: trim(row.ps_setor_responsavel),
    abrangencia: trim(row.ps_abrangencia),
    natureza_juridica: trim(row.ps_natureza_juridica),
    cnpj: trim(row.ps_cnpj),
    telefone: trim(row.ps_telefone),
    cep: trim(row.ps_cep),
    endereco: trim(row.ps_endereco),
    numero: trim(row.ps_numero),
    bairro: trim(row.ps_bairro),
    responsavel: trim(row.ps_nome_responsavel),
    cargo: trim(row.ps_cargo),
    email: trim(row.ps_email),
  }
}

function campo(label, valor, unidade = '') {
  return {
    label,
    valor: trim(valor),
    unidade: trim(unidade),
  }
}

class RelatorioCadastroRepository {
  async montar(idMunicipio, ano) {
    const db = Database.connection('tedplan_db')

    const municipio = await db
      .from('tedplan.municipios')
      .where('id_municipio', idMunicipio)
      .first()

    if (!municipio) return null

    const titular = await db
      .from('tedplan.titular_servicos_ms')
      .where('id_municipio', idMunicipio)
      .orderBy('id_titular_servicos_ms', 'desc')
      .first()

    const agua = await db
      .from('tedplan.ps_abastecimento_agua')
      .where('id_municipio', idMunicipio)
      .orderBy('id_ps_abastecimento_agua', 'desc')
      .first()

    const esgoto = await db
      .from('tedplan.ps_esgotamento_sanitario')
      .where('id_municipio', idMunicipio)
      .orderBy('id_ps_esgotamento_sanitario', 'desc')
      .first()

    const drenagem = await db
      .from('tedplan.ps_drenagem_aguas_pluviais')
      .where('id_municipio', idMunicipio)
      .orderBy('id_ps_drenagem_aguas_pluviais', 'desc')
      .first()

    const residuos = await db
      .from('tedplan.ps_residuo_solido')
      .where('id_municipio', idMunicipio)
      .orderBy('id_ps_residuo_solido', 'desc')
      .first()

    const regulador = await db
      .from('tedplan.regulador_fiscalizador_ss')
      .where('id_municipio', idMunicipio)
      .orderBy('id_regulador_fiscalizador_ss', 'desc')
      .first()

    const controleSocial = await db
      .from('tedplan.controle_social_sms')
      .where('id_municipio', idMunicipio)
      .orderBy('id_controle_social_sms', 'desc')
      .first()

    const responsavelSimisab = await db
      .from('tedplan.responsavel_simisab')
      .where('id_municipio', idMunicipio)
      .orderBy('id_responsavel_simisab', 'desc')
      .first()

    // dados_demograficos / dados_geograficos: tabelas removidas.
    // Os valores vêm dos formulários dinâmicos (menu Dados Habitacionais) via indicador_municipio.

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
      WHERE m.id_modulo = 3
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

    const menusCompletos = Array.from(menusMap.values())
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

    function normalizarNome(nome) {
      return trim(nome)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
    }

    function camposDoMenuItem(nomeAlvo) {
      const alvo = normalizarNome(nomeAlvo)
      for (const menu of menusCompletos) {
        for (const item of menu.itens || []) {
          if (normalizarNome(item.nome) === alvo) {
            return (item.indicadores || []).map((ind) =>
              campo(ind.descricao || ind.codigo, ind.valor, ind.unidade)
            )
          }
        }
      }
      return []
    }

    // Fallback por código quando o menu dinâmico ainda não listar o indicador
    const DEMO_FALLBACK = [
      { codigo: 'dd_populacao_urbana', label: 'População urbana', unidade: 'habitantes' },
      { codigo: 'dd_populacao_rural', label: 'População rural', unidade: 'habitantes' },
      { codigo: 'dd_populacao_total', label: 'População total', unidade: 'habitantes' },
      { codigo: 'dd_total_moradias', label: 'Total de moradias', unidade: 'moradias' },
      { codigo: 'OGM4001', label: 'Quantidade de estabelecimentos urbanos', unidade: 'Unidades' },
      { codigo: 'OGM4002', label: 'Quantidade de estabelecimentos rurais', unidade: 'Unidades' },
      { codigo: 'OGM4003', label: 'Quantidade de estabelecimentos totais', unidade: 'Unidades' },
      { codigo: 'OGM4004', label: 'Quantidade de domicílios urbanos', unidade: 'Domicílios' },
      { codigo: 'OGM4005', label: 'Quantidade de domicílios rurais', unidade: 'Domicílios' },
      { codigo: 'OGM4006', label: 'Quantidade de domicílios totais', unidade: 'Domicílios' },
      { codigo: 'OGM4007', label: 'Extensão total de vias públicas urbanas com pavimento', unidade: 'Km' },
      { codigo: 'OGM4008', label: 'Extensão total de vias públicas urbanas sem pavimento', unidade: 'Km' },
      { codigo: 'OGM4009', label: 'Extensão total de vias públicas urbanas', unidade: 'Km' },
    ]

    const GEO_FALLBACK = [
      { codigo: 'OGM0001', label: 'Nome da mesorregião geográfica' },
      { codigo: 'OGM0002', label: 'Nome da microrregião geográfica' },
      { codigo: 'OGM0003', label: 'O município pertence a uma RM, RIDE, Aglomeração Urbana ou Microrregião legalmente instituída?' },
      { codigo: 'OGM0004', label: 'Nome oficial (RM, RIDE, Aglomeração Urbana ou Microrregião)' },
      { codigo: 'OGM0005', label: 'Área territorial total', unidade: 'km²' },
      { codigo: 'OGM0006', label: 'Total de áreas urbanizadas', unidade: 'km²' },
      { codigo: 'OGM0007', label: 'Quantidade de distritos em que se divide o município', unidade: 'Unidades' },
      { codigo: 'OGM0008', label: 'Quantidade de localidades urbanas existentes, inclusive a sede', unidade: 'Unidades' },
      { codigo: 'OGM0009', label: 'Quantidade de aglomerados rurais de características urbanas', unidade: 'Unidades' },
      { codigo: 'OGM0010', label: 'Cota altimétrica de referência', unidade: 'm' },
      { codigo: 'OGM0011', label: 'Cota altimétrica mínima', unidade: 'm' },
      { codigo: 'OGM0012', label: 'Cota altimétrica máxima', unidade: 'm' },
      { codigo: 'OGM0101', label: 'Existem Aldeias Indígenas no município?' },
      { codigo: 'OGM0102', label: 'Quantidade de moradias/habitações nas Aldeias Indígenas', unidade: 'moradias' },
      { codigo: 'OGM0103', label: 'População permanente estimada nas Aldeias Indígenas', unidade: 'habitantes' },
      { codigo: 'OGM0104', label: 'Existem Terras Quilombolas no município?' },
      { codigo: 'OGM0105', label: 'Quantidade de moradias/habitações nas Terras Quilombolas', unidade: 'moradias' },
      { codigo: 'OGM0106', label: 'População permanente estimada nas Terras Quilombolas', unidade: 'habitantes' },
      { codigo: 'OGM0107', label: 'Existem Comunidades Extrativistas no município?' },
      { codigo: 'OGM0108', label: 'Quantidade de moradias/habitações nas Comunidades Extrativistas', unidade: 'moradias' },
      { codigo: 'OGM0109', label: 'População permanente estimada nas Comunidades Extrativistas', unidade: 'habitantes' },
    ]

    function camposPorCodigos(definicoes) {
      return definicoes.map((def) =>
        campo(def.label, valorPorCodigo.get(def.codigo), def.unidade || '')
      )
    }

    let dadosDemograficos = camposDoMenuItem('Dados Demográficos')
    let dadosGeograficos = camposDoMenuItem('Dados Geográficos')

    if (!dadosDemograficos.length) {
      dadosDemograficos = camposPorCodigos(DEMO_FALLBACK)
    }
    if (!dadosGeograficos.length) {
      dadosGeograficos = camposPorCodigos(GEO_FALLBACK)
    }

    // Evita duplicar no PDF as seções já renderizadas como blocos fixos
    const nomesExtraidos = new Set([
      normalizarNome('Dados Demográficos'),
      normalizarNome('Dados Geográficos'),
    ])
    const menus = menusCompletos
      .map((menu) => ({
        ...menu,
        itens: (menu.itens || []).filter(
          (item) => !nomesExtraidos.has(normalizarNome(item.nome))
        ),
      }))
      .filter((menu) => (menu.itens || []).length > 0 || normalizarNome(menu.titulo) !== normalizarNome('Dados Habitacionais'))

    return {
      ano,
      municipio: {
        id_municipio: municipio.id_municipio,
        nome: trim(municipio.nome),
        codigo_ibge: trim(municipio.codigo_ibge),
        cnpj: trim(municipio.cnpj),
        nome_prefeitura: trim(municipio.nome_prefeitura),
        cep: trim(municipio.cep),
        endereco: trim(municipio.endereco),
        numero: trim(municipio.numero),
        bairro: trim(municipio.bairro),
        telefone: trim(municipio.municipio_telefone),
        email: trim(municipio.municipio_email),
        prefeito: trim(municipio.nome_prefeito),
      },
      titular: {
        setor_responsavel: trim(titular && titular.setor_responsavel_tsms),
        telefone_comercial: trim(titular && titular.telefone_comercial_tsms),
        responsavel: trim(titular && titular.nome_responsavel_tsms),
        cargo: trim(titular && titular.cargo_tsms),
        telefone: trim(titular && titular.telefone_tsms),
        email: trim(titular && titular.email_tsms),
      },
      prestadores: {
        agua: mapPrestador(agua),
        esgoto: mapPrestador(esgoto),
        drenagem: mapPrestador(drenagem),
        residuos: mapPrestador(residuos),
      },
      regulador: {
        setor_responsavel: trim(regulador && regulador.setor_responsavel),
        telefone_comercial: trim(regulador && regulador.telefone_comercial),
        responsavel: trim(regulador && regulador.nome_responsavel),
        cargo: trim(regulador && regulador.cargo),
        funcao: trim(regulador && regulador.funcao),
        telefone: trim(regulador && regulador.telefone),
        email: trim(regulador && regulador.email),
        descricao: trim(regulador && regulador.descricao),
      },
      controle_social: {
        setor_responsavel: trim(controleSocial && controleSocial.setor_responsavel_cs_sms),
        telefone: trim(controleSocial && controleSocial.telefone_cs_sms),
        email: trim(controleSocial && controleSocial.email_cs_sms),
      },
      responsavel_simisab: {
        nome: trim(responsavelSimisab && responsavelSimisab.simisab_nome_responsavel),
        telefone: trim(responsavelSimisab && responsavelSimisab.simisab_telefone),
        email: trim(responsavelSimisab && responsavelSimisab.simisab_email),
      },
      dados_geograficos: dadosGeograficos,
      dados_demograficos: dadosDemograficos,
      menus,
    }
  }
}

module.exports = RelatorioCadastroRepository
