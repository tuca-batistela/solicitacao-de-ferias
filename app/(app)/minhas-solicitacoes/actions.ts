'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_RECUSADO_PELO_GESTOR,
  hojeNoBrasil,
  paraIso,
} from '@/lib/domain/solicitacao'

export async function aceitarLeitura(id: string) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user) {
    return { ok: false as const, erro: 'Faça login para aceitar a leitura.' }
  }

  if (user.app_metadata?.papel !== 'colaborador') {
    return { ok: false as const, erro: 'Somente o colaborador aceita a leitura.' }
  }

  const { data: linhas, error } = await supabase
    .from('solicitacoes')
    .update({ data_leitura: paraIso(hojeNoBrasil()) })
    .eq('id', id)
    .eq('solicitante_id', user.id)
    .eq('status', STATUS_RECUSADO_PELO_GESTOR)
    .is('data_leitura', null)
    .select('id')

  if (error || !linhas?.length) {
    return { ok: false as const, erro: 'Não foi possível registrar a leitura.' }
  }

  revalidatePath('/minhas-solicitacoes')
  revalidatePath('/avisos')
  revalidatePath('/recebidas')
  return { ok: true as const }
}
