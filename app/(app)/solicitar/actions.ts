'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_ENVIADO_AO_GESTOR,
  erroDeEnvio,
  hojeNoBrasil,
  type RascunhoSolicitacao,
} from '@/lib/domain/solicitacao'

export async function enviarSolicitacao(rascunho: RascunhoSolicitacao) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user) {
    return { ok: false as const, erro: 'Faça login para enviar.' }
  }

  if (user.app_metadata?.papel !== 'colaborador') {
    return { ok: false as const, erro: 'Somente o colaborador envia a solicitação.' }
  }

  const erro = erroDeEnvio(rascunho, hojeNoBrasil())
  if (erro) {
    return { ok: false as const, erro }
  }

  const { error } = await supabase.from('solicitacoes').insert({
    nome: rascunho.nome.trim(),
    data_envio: rascunho.dataEnvio,
    falou_com_equipe: rascunho.falouComEquipe,
    data_saida_ferias: rascunho.dataSaida,
    quantidade_dias: Number(rascunho.quantidadeDias),
    status: STATUS_ENVIADO_AO_GESTOR,
    solicitante_id: user.id,
  })

  if (error) {
    return { ok: false as const, erro: 'Não foi possível enviar a solicitação.' }
  }

  revalidatePath('/minhas-solicitacoes')
  return { ok: true as const, status: STATUS_ENVIADO_AO_GESTOR }
}
