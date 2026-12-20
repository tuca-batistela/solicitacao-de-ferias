export const STATUS_ENVIADO_AO_GESTOR = 'enviado para o gestor'
export const STATUS_APROVADO_PELO_GESTOR = 'aprovado pelo gestor'
export const STATUS_RECUSADO_PELO_GESTOR = 'recusado pelo gestor'
export const STATUS_EM_ATENDIMENTO_NO_DP = 'em atendimento no DP'
export const STATUS_AGUARDANDO_ASSINATURA = 'aguardando assinatura'
export const STATUS_ENCERRADO = 'encerrado'
export const PRAZO_MINIMO_DIAS = 15
export const PRAZO_RESPOSTA_DIAS = 10
export const PRAZO_SEGUIMENTO_DIAS = 10
export const ANTECEDENCIA_ASSINATURA_DIAS = 5

export const STATUS_ABERTOS_DP = [
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_EM_ATENDIMENTO_NO_DP,
  STATUS_AGUARDANDO_ASSINATURA,
] as const

export const TEXTO_BLOQUEIO_SEGUIMENTO =
  'A aprovação chegou com menos de 10 dias para o início. Não é possível dar seguimento.'

export const TEXTO_BLOQUEIO_CHAMADO =
  'O chamado para assinar só segue com 5 dias ou mais de antecedência.'

export const MOTIVOS_RECUSA = [
  'Dados faltantes',
  'Não combinou com a equipe',
  'Outros',
] as const

export type MotivoRecusa = (typeof MOTIVOS_RECUSA)[number]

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

export function paraIso(data: Date) {
  const local = dataLocal(data)
  const mes = String(local.getMonth() + 1).padStart(2, '0')
  const dia = String(local.getDate()).padStart(2, '0')
  return `${local.getFullYear()}-${mes}-${dia}`
}

export function dataMinimaDeSaida(hoje: Date) {
  const data = dataLocal(hoje)
  data.setDate(data.getDate() + PRAZO_MINIMO_DIAS)
  return paraIso(data)
}

export function prazoFinal(dataEnvio: string) {
  const data = parseDataIso(dataEnvio)
  if (!data) return null
  data.setDate(data.getDate() + PRAZO_RESPOSTA_DIAS)
  return paraIso(data)
}

export function seguimentoPermitido(
  dataResposta: string | null,
  dataSaida: string | null,
) {
  if (!dataResposta || !dataSaida) return false
  const resposta = parseDataIso(dataResposta)
  const saida = parseDataIso(dataSaida)
  if (!resposta || !saida) return false
  return diferencaEmDias(resposta, saida) >= PRAZO_SEGUIMENTO_DIAS
}

export function chamadoPermitido(dataSaida: string | null, hoje: Date) {
  if (!dataSaida) return false
  const saida = parseDataIso(dataSaida)
  if (!saida) return false
  return diferencaEmDias(hoje, saida) >= ANTECEDENCIA_ASSINATURA_DIAS
}

export function prazoRespostaNoFim(dataEnvio: string | null, hoje: Date) {
  if (!dataEnvio) return false
  const prazo = prazoFinal(dataEnvio)
  if (!prazo) return false
  const data = parseDataIso(prazo)
  if (!data) return false
  return diferencaEmDias(hoje, data) <= 0
}

export function limiteEnvioComPrazoNoFim(hoje: Date) {
  const data = dataLocal(hoje)
  data.setDate(data.getDate() - PRAZO_RESPOSTA_DIAS)
  return paraIso(data)
}

export function comQuemDp(status: string, nome: string, atendidoPor: string) {
  if (status === STATUS_EM_ATENDIMENTO_NO_DP) return atendidoPor || '—'
  if (status === STATUS_AGUARDANDO_ASSINATURA) return nome || '—'
  if (status === STATUS_ENCERRADO) return 'Encerrado'
  return 'Ainda não iniciado'
}

export function dataDoTempoDp(
  status: string,
  dataResposta: string | null,
  dataEtapa: string | null,
) {
  if (status === STATUS_APROVADO_PELO_GESTOR) return dataResposta ?? ''
  return dataEtapa ?? ''
}

export function bloqueioDp(
  status: string,
  dataResposta: string | null,
  dataSaida: string | null,
  hoje: Date,
) {
  if (
    status === STATUS_APROVADO_PELO_GESTOR &&
    !seguimentoPermitido(dataResposta, dataSaida)
  ) {
    return TEXTO_BLOQUEIO_SEGUIMENTO
  }

  if (status === STATUS_EM_ATENDIMENTO_NO_DP) {
    if (!seguimentoPermitido(dataResposta, dataSaida)) {
      return TEXTO_BLOQUEIO_SEGUIMENTO
    }
    if (!chamadoPermitido(dataSaida, hoje)) return TEXTO_BLOQUEIO_CHAMADO
  }

  return ''
}

export function textoAvisoPendenteDp(quantidade: number) {
  if (quantidade === 1) {
    return 'Há um processo que ainda não começou a ser atendido.'
  }
  return `Há ${quantidade} processos que ainda não começaram a ser atendidos.`
}

export function textoAvisoPrazoDp(quantidade: number) {
  if (quantidade === 1) {
    return 'Há um processo perto de encerrar o prazo de resposta.'
  }
  return `Há ${quantidade} processos perto de encerrar o prazo de resposta.`
}

export function pesoProcessoDp(status: string) {
  if (status === STATUS_APROVADO_PELO_GESTOR) return 0
  if (status === STATUS_EM_ATENDIMENTO_NO_DP) return 1
  if (status === STATUS_AGUARDANDO_ASSINATURA) return 2
  return 3
}

export function motivoValido(valor: string): valor is MotivoRecusa {
  return (MOTIVOS_RECUSA as readonly string[]).includes(valor)
}

export function textoAvisoNovaSolicitacao(quantidade: number) {
  if (quantidade === 1) return 'Chegou uma nova solicitação de férias.'
  return `Chegaram ${quantidade} novas solicitações de férias.`
}

export function compararRecebidas(
  a: { status: string | null; dataEnvio: string },
  b: { status: string | null; dataEnvio: string },
) {
  const peso = (status: string | null) =>
    status === STATUS_ENVIADO_AO_GESTOR ? 0 : 1
  const porPendencia = peso(a.status) - peso(b.status)
  if (porPendencia !== 0) return porPendencia
  return a.dataEnvio.localeCompare(b.dataEnvio)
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
