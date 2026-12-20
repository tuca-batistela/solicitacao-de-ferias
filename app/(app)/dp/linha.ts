import {
  STATUS_ABERTOS_DP,
  STATUS_AGUARDANDO_ASSINATURA,
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_EM_ATENDIMENTO_NO_DP,
  STATUS_ENCERRADO,
  bloqueioDp,
  comQuemDp,
  dataDoTempoDp,
  formatarData,
  hojeNoBrasil,
  pesoProcessoDp,
  prazoFinal,
  prazoRespostaNoFim,
  textoTempoDecorrido,
} from '@/lib/domain/solicitacao'

export type RegistroDp = {
  id: string
  nome: string | null
  data_envio: string | null
  data_saida_ferias: string | null
  quantidade_dias: number | null
  status: string | null
  data_resposta: string | null
  atendido_por: string | null
  data_etapa: string | null
  data_aceite_prazo: string | null
}

export type LinhaDp = {
  id: string
  nome: string
  status: string
  saidaTexto: string
  dias: string
  comQuem: string
  tempo: string
  iniciadoPor: string
  aprovadoTexto: string
  prazo: string
  prazoTexto: string
  confirmadoTexto: string
  referencia: string
  bloqueio: string
  iniciar: boolean
  chamar: boolean
  encerrar: boolean
  aceitar: boolean
  aberto: boolean
  aguardando: boolean
  encerrado: boolean
}

const SELECT_DP =
  'id, nome, data_envio, data_saida_ferias, quantidade_dias, status, data_resposta, atendido_por, data_etapa, data_aceite_prazo'

export { SELECT_DP }

export function mapearLinhaDp(registro: RegistroDp, hoje = hojeNoBrasil()): LinhaDp {
  const status = registro.status ?? ''
  const nome = registro.nome?.trim() || '—'
  const atendidoPor = registro.atendido_por?.trim() || ''
  const referencia = dataDoTempoDp(status, registro.data_resposta, registro.data_etapa)
  const prazo = registro.data_envio ? prazoFinal(registro.data_envio) : null
  const bloqueio = bloqueioDp(
    status,
    registro.data_resposta,
    registro.data_saida_ferias,
    hoje,
  )
  const aberto = (STATUS_ABERTOS_DP as readonly string[]).includes(status)

  return {
    id: registro.id,
    nome,
    status: status || '—',
    saidaTexto: registro.data_saida_ferias
      ? formatarData(registro.data_saida_ferias)
      : '—',
    dias:
      registro.quantidade_dias == null ? '—' : String(registro.quantidade_dias),
    comQuem: comQuemDp(status, nome, atendidoPor),
    tempo: referencia ? textoTempoDecorrido(referencia, hoje) : '—',
    iniciadoPor:
      atendidoPor && status !== STATUS_EM_ATENDIMENTO_NO_DP ? atendidoPor : '',
    aprovadoTexto: registro.data_resposta
      ? formatarData(registro.data_resposta)
      : '—',
    prazo: prazo ?? '',
    prazoTexto: prazo ? formatarData(prazo) : '—',
    confirmadoTexto:
      status === STATUS_ENCERRADO && registro.data_etapa
        ? formatarData(registro.data_etapa)
        : '',
    referencia,
    bloqueio,
    iniciar: status === STATUS_APROVADO_PELO_GESTOR && !bloqueio,
    chamar: status === STATUS_EM_ATENDIMENTO_NO_DP && !bloqueio,
    encerrar: status === STATUS_AGUARDANDO_ASSINATURA,
    aceitar:
      aberto &&
      !registro.data_aceite_prazo &&
      prazoRespostaNoFim(registro.data_envio, hoje),
    aberto,
    aguardando: status === STATUS_AGUARDANDO_ASSINATURA,
    encerrado: status === STATUS_ENCERRADO,
  }
}

export function compararAbertos(a: LinhaDp, b: LinhaDp) {
  const porEtapa = pesoProcessoDp(a.status) - pesoProcessoDp(b.status)
  if (porEtapa !== 0) return porEtapa
  return a.referencia.localeCompare(b.referencia)
}
