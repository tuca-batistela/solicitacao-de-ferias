import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_APROVADO_PELO_GESTOR,
  compararRecebidas,
} from '@/lib/domain/solicitacao'
import { mapearLinha, type RegistroGestor } from '../gestor/linha'
import { PainelGestor } from './painel'

export default async function PainelPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user
  if (!user) redirect('/login')

  if (user.app_metadata?.papel !== 'gestor') {
    return (
      <p className="text-sm text-muted-foreground">Esta tela é do gestor.</p>
    )
  }

  const { data: registros, error } = await supabase
    .from('solicitacoes')
    .select(
      'id, nome, data_envio, data_saida_ferias, quantidade_dias, falou_com_equipe, status, data_resposta, motivo_recusa, data_leitura',
    )

  const linhas = ((registros ?? []) as RegistroGestor[])
    .map((registro) => mapearLinha(registro))
    .sort(compararRecebidas)
  const pendentes = linhas.filter((linha) => linha.pendente)
  const aprovadas = linhas.filter(
    (linha) => linha.status === STATUS_APROVADO_PELO_GESTOR,
  )

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Painel</h1>
        <p className="text-sm text-muted-foreground">
          O que precisa aprovar, o que já foi aprovado e o mais urgente pela
          data da solicitação.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar as solicitações.
        </p>
      ) : (
        <PainelGestor
          pendentes={pendentes}
          aprovadas={aprovadas}
          urgentes={pendentes}
        />
      )}
    </section>
  )
}
