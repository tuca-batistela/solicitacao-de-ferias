import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { compararRecebidas } from '@/lib/domain/solicitacao'
import { mapearLinha, type RegistroGestor } from '../gestor/linha'
import { ListaRecebidas } from './lista'

export default async function RecebidasPage() {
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

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">
          Solicitações recebidas
        </h1>
        <p className="text-sm text-muted-foreground">
          Pendentes primeiro, da mais antiga para a mais nova. O prazo final é
          10 dias depois da data da solicitação.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar as solicitações.
        </p>
      ) : null}
      {!error && linhas.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Nenhuma solicitação recebida.
        </p>
      ) : null}
      {!error && linhas.length > 0 ? <ListaRecebidas linhas={linhas} /> : null}
    </section>
  )
}
