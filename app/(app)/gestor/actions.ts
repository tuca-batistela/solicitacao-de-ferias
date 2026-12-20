'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_ENVIADO_AO_GESTOR,
  STATUS_RECUSADO_PELO_GESTOR,
  hojeNoBrasil,
  motivoValido,
  paraIso,
} from '@/lib/domain/solicitacao'

export async function aceitarSolicitacao(id: string) {
  return responder(id, STATUS_APROVADO_PELO_GESTOR, null)
}

export async function recusarSolicitacao(id: string, motivo: string) {
  if (!motivoValido(motivo)) {
    return { ok: false as const, erro: 'Escolha o motivo da recusa.' }
  }
  return responder(id, STATUS_RECUSADO_PELO_GESTOR, motivo)
}

async function responder(
  id: string,
  status: string,
  motivo: string | null,
) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user) {
    return { ok: false as const, erro: 'Faça login para responder.' }
  }

  if (user.app_metadata?.papel !== 'gestor') {
    return { ok: false as const, erro: 'Somente o gestor responde a solicitação.' }
  }

  const { data: linhas, error } = await supabase
    .from('solicitacoes')
    .update({
      status,
      data_resposta: paraIso(hojeNoBrasil()),
      motivo_recusa: motivo,
    })
    .eq('id', id)
    .eq('status', STATUS_ENVIADO_AO_GESTOR)
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível registrar a resposta.' }
  }

  revalidatePath('/recebidas')
  revalidatePath('/painel')
  revalidatePath('/avisos')
  return { ok: true as const, status }
}
