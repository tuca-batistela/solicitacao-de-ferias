import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  diasDesdeEnvio,
  formatarData,
  hojeNoBrasil,
  textoTempoDecorrido,
} from '@/lib/domain/solicitacao'
import { ListaSolicitacoes, type SolicitacaoLinha } from './lista'

type Registro = {
  id: string
  data_envio: string | null
  status: string | null
}

export default async function MinhasSolicitacoesPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user
  if (!user) redirect('/login')

  if (user.app_metadata?.papel !== 'colaborador') {
    return (
      <p className="text-sm text-muted-foreground">
        Esta tela é do colaborador.
      </p>
    )
  }

  const { data: registros, error } = await supabase
    .from('solicitacoes')
    .select('id, data_envio, status')
    .order('data_envio', { ascending: true })

  const hoje = hojeNoBrasil()
  const linhas: SolicitacaoLinha[] = ((registros ?? []) as Registro[]).map(
    (registro) => ({
      id: registro.id,
      dataEnvio: registro.data_envio ?? '',
      dataEnvioTexto: registro.data_envio
        ? formatarData(registro.data_envio)
        : '—',
      status: registro.status ?? '—',
      tempo: registro.data_envio
        ? textoTempoDecorrido(registro.data_envio, hoje)
        : '—',
      dias: registro.data_envio ? (diasDesdeEnvio(registro.data_envio, hoje) ?? 0) : 0,
    }),
  )

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Minhas solicitações</h1>
        <p className="text-sm text-muted-foreground">
          Data de envio, status e quanto tempo já passou.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar as solicitações.
        </p>
      ) : null}
      {!error && linhas.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nenhuma solicitação enviada.</p>
      ) : null}
      {!error && linhas.length > 0 ? <ListaSolicitacoes linhas={linhas} /> : null}
    </section>
  )
}
