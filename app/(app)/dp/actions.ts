'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_ABERTOS_DP,
  STATUS_AGUARDANDO_ASSINATURA,
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_EM_ATENDIMENTO_NO_DP,
  STATUS_ENCERRADO,
  TEXTO_BLOQUEIO_CHAMADO,
  TEXTO_BLOQUEIO_SEGUIMENTO,
  chamadoPermitido,
  hojeNoBrasil,
  limiteEnvioComPrazoNoFim,
  paraIso,
  prazoRespostaNoFim,
  seguimentoPermitido,
} from '@/lib/domain/solicitacao'

type Atual = {
  id: string
  status: string | null
  data_resposta: string | null
  data_saida_ferias: string | null
  data_envio: string | null
  data_aceite_prazo: string | null
}

async function sessaoDp() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user) {
    return { ok: false as const, erro: 'Faça login para continuar.' }
  }

  if (user.app_metadata?.papel !== 'dp') {
    return { ok: false as const, erro: 'Somente o DP conduz o processo.' }
  }

  return { ok: true as const, supabase, user }
}

function atualizarTelas() {
  revalidatePath('/processos')
  revalidatePath('/avisos-dp')
}

export async function iniciarAtendimento(id: string) {
  const sessao = await sessaoDp()
  if (!sessao.ok) return sessao

  const atual = await ler(sessao.supabase, id)
  if (!atual || atual.status !== STATUS_APROVADO_PELO_GESTOR) {
    return { ok: false as const, erro: 'Não foi possível iniciar o atendimento.' }
  }

  if (!seguimentoPermitido(atual.data_resposta, atual.data_saida_ferias)) {
    return { ok: false as const, erro: TEXTO_BLOQUEIO_SEGUIMENTO }
  }

  const email = sessao.user.email?.trim()
  if (!email) {
    return {
      ok: false as const,
      erro: 'Não foi possível identificar quem inicia o atendimento.',
    }
  }

  const { data: linhas, error } = await sessao.supabase
    .from('solicitacoes')
    .update({
      status: STATUS_EM_ATENDIMENTO_NO_DP,
      atendido_por: email,
      data_etapa: paraIso(hojeNoBrasil()),
    })
    .eq('id', id)
    .eq('status', STATUS_APROVADO_PELO_GESTOR)
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível iniciar o atendimento.' }
  }

  atualizarTelas()
  return { ok: true as const }
}

export async function chamarParaAssinar(id: string) {
  const sessao = await sessaoDp()
  if (!sessao.ok) return sessao

  const atual = await ler(sessao.supabase, id)
  if (!atual || atual.status !== STATUS_EM_ATENDIMENTO_NO_DP) {
    return { ok: false as const, erro: 'Não foi possível registrar o chamado.' }
  }

  if (!seguimentoPermitido(atual.data_resposta, atual.data_saida_ferias)) {
    return { ok: false as const, erro: TEXTO_BLOQUEIO_SEGUIMENTO }
  }

  if (!chamadoPermitido(atual.data_saida_ferias, hojeNoBrasil())) {
    return { ok: false as const, erro: TEXTO_BLOQUEIO_CHAMADO }
  }

  const { data: linhas, error } = await sessao.supabase
    .from('solicitacoes')
    .update({
      status: STATUS_AGUARDANDO_ASSINATURA,
      data_etapa: paraIso(hojeNoBrasil()),
    })
    .eq('id', id)
    .eq('status', STATUS_EM_ATENDIMENTO_NO_DP)
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível registrar o chamado.' }
  }

  atualizarTelas()
  return { ok: true as const }
}

export async function encerrarProcesso(id: string) {
  const sessao = await sessaoDp()
  if (!sessao.ok) return sessao

  const atual = await ler(sessao.supabase, id)
  if (!atual || atual.status !== STATUS_AGUARDANDO_ASSINATURA) {
    return { ok: false as const, erro: 'Não foi possível encerrar o processo.' }
  }

  const { data: linhas, error } = await sessao.supabase
    .from('solicitacoes')
    .update({
      status: STATUS_ENCERRADO,
      data_etapa: paraIso(hojeNoBrasil()),
    })
    .eq('id', id)
    .eq('status', STATUS_AGUARDANDO_ASSINATURA)
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível encerrar o processo.' }
  }

  atualizarTelas()
  return { ok: true as const }
}

export async function aceitarAvisoPrazo() {
  const sessao = await sessaoDp()
  if (!sessao.ok) return sessao

  const hoje = hojeNoBrasil()
  const { data, error: leitura } = await sessao.supabase
    .from('solicitacoes')
    .select('id, status, data_envio, data_aceite_prazo')

  if (leitura) {
    return { ok: false as const, erro: 'Não foi possível registrar o aceite.' }
  }

  const ids = ((data ?? []) as Atual[])
    .filter(
      (linha) =>
        !!linha.status &&
        (STATUS_ABERTOS_DP as readonly string[]).includes(linha.status) &&
        !linha.data_aceite_prazo &&
        prazoRespostaNoFim(linha.data_envio, hoje),
    )
    .map((linha) => linha.id)

  if (!ids.length) {
    return { ok: false as const, erro: 'Não há aviso de prazo para aceitar.' }
  }

  const { data: linhas, error } = await sessao.supabase
    .from('solicitacoes')
    .update({ data_aceite_prazo: paraIso(hoje) })
    .in('id', ids)
    .is('data_aceite_prazo', null)
    .lte('data_envio', limiteEnvioComPrazoNoFim(hoje))
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível registrar o aceite.' }
  }

  atualizarTelas()
  return { ok: true as const }
}

async function ler(
  supabase: Awaited<ReturnType<typeof createClient>>,
  id: string,
) {
  const { data } = await supabase
    .from('solicitacoes')
    .select(
      'id, status, data_resposta, data_saida_ferias, data_envio, data_aceite_prazo',
    )
    .eq('id', id)
    .maybeSingle()

  return (data as Atual | null) ?? null
}
