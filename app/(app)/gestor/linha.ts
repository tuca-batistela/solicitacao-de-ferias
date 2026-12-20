import {
  STATUS_ENVIADO_AO_GESTOR,
  formatarData,
  prazoFinal,
} from '@/lib/domain/solicitacao'

export type RegistroGestor = {
  id: string
  nome: string | null
  data_envio: string | null
  data_saida_ferias: string | null
  quantidade_dias: number | null
  falou_com_equipe: boolean | null
  status: string | null
  data_resposta: string | null
  motivo_recusa: string | null
  data_leitura: string | null
}

export type LinhaGestor = {
  id: string
  nome: string
  dataEnvio: string
  dataEnvioTexto: string
  prazo: string
  prazoTexto: string
  saidaTexto: string
  dias: string
  equipe: string
  status: string
  pendente: boolean
  respostaTexto: string
  motivo: string
  leitura: string
  leituraTexto: string
}

export function mapearLinha(registro: RegistroGestor): LinhaGestor {
  const prazo = registro.data_envio ? prazoFinal(registro.data_envio) : null
  return {
    id: registro.id,
    nome: registro.nome?.trim() || '—',
    dataEnvio: registro.data_envio ?? '',
    dataEnvioTexto: registro.data_envio
      ? formatarData(registro.data_envio)
      : '—',
    prazo: prazo ?? '',
    prazoTexto: prazo ? formatarData(prazo) : '—',
    saidaTexto: registro.data_saida_ferias
      ? formatarData(registro.data_saida_ferias)
      : '—',
    dias:
      registro.quantidade_dias == null ? '—' : String(registro.quantidade_dias),
    equipe:
      registro.falou_com_equipe == null
        ? '—'
        : registro.falou_com_equipe
          ? 'Sim'
          : 'Não',
    status: registro.status ?? '—',
    pendente: registro.status === STATUS_ENVIADO_AO_GESTOR,
    respostaTexto: registro.data_resposta
      ? formatarData(registro.data_resposta)
      : '',
    motivo: registro.motivo_recusa ?? '',
    leitura: registro.data_leitura ?? '',
    leituraTexto: registro.data_leitura
      ? formatarData(registro.data_leitura)
      : '',
  }
}
