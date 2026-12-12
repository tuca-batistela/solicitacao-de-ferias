export const STATUS_ENVIADO_AO_GESTOR = 'enviado para o gestor'
export const PRAZO_MINIMO_DIAS = 15

export type RascunhoSolicitacao = {
  nome: string
  dataEnvio: string
  falouComEquipe: boolean | null
  dataSaida: string
  quantidadeDias: string
}

export function dataLocal(data: Date) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate())
}

export function parseDataIso(valor: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor)
  if (!match) return null
  const ano = Number(match[1])
  const mes = Number(match[2])
  const dia = Number(match[3])
  const data = new Date(ano, mes - 1, dia)
  if (
    data.getFullYear() !== ano ||
    data.getMonth() !== mes - 1 ||
    data.getDate() !== dia
  ) {
    return null
  }
  return data
}

export function diferencaEmDias(de: Date, ate: Date) {
  const ms = dataLocal(ate).getTime() - dataLocal(de).getTime()
  return Math.round(ms / 86_400_000)
}

export function dataMinimaDeSaida(hoje: Date) {
  const data = dataLocal(hoje)
  data.setDate(data.getDate() + PRAZO_MINIMO_DIAS)
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${data.getFullYear()}-${mes}-${dia}`
}

export function formatarData(valor: string) {
  const data = parseDataIso(valor)
  if (!data) return valor
  return data.toLocaleDateString('pt-BR')
}

export function hojeNoBrasil(agora = new Date()) {
  const iso = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(agora)
  const data = parseDataIso(iso)
  if (!data) {
    throw new Error('Data de hoje inválida.')
  }
  return data
}

export function diasDesdeEnvio(dataEnvio: string, hoje: Date) {
  const envio = parseDataIso(dataEnvio)
  if (!envio) return null
  return Math.max(0, diferencaEmDias(envio, hoje))
}

export function textoTempoDecorrido(dataEnvio: string, hoje: Date) {
  const dias = diasDesdeEnvio(dataEnvio, hoje)
  if (dias === null) return '—'
  if (dias === 1) return '1 dia'
  return `${dias} dias`
}

export function erroDeEnvio(rascunho: RascunhoSolicitacao, hoje: Date) {
  const nome = rascunho.nome.trim()
  const quantidade = Number(rascunho.quantidadeDias)
  const camposIncompletos =
    !nome ||
    !rascunho.dataEnvio ||
    rascunho.falouComEquipe === null ||
    !rascunho.dataSaida ||
    !rascunho.quantidadeDias.trim()

  if (camposIncompletos) {
    return 'Preencha todos os campos antes de enviar.'
  }

  if (!parseDataIso(rascunho.dataEnvio) || !parseDataIso(rascunho.dataSaida)) {
    return 'Informe as datas completas.'
  }

  if (!Number.isInteger(quantidade) || quantidade < 1) {
    return 'Informe a quantidade de dias.'
  }

  if (rascunho.falouComEquipe === false) {
    return 'Não é possível enviar sem ter falado com a equipe.'
  }

  const saida = parseDataIso(rascunho.dataSaida)
  if (!saida || diferencaEmDias(hoje, saida) < PRAZO_MINIMO_DIAS) {
    return 'Não é possível solicitar com menos de 15 dias de antecedência.'
  }

  return null
}
