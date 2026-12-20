import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  SELECT_DP,
  compararAbertos,
  mapearLinhaDp,
  type RegistroDp,
} from '../dp/linha'
import { PainelDp } from './painel'

export default async function ProcessosPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user
  if (!user) redirect('/login')

  if (user.app_metadata?.papel !== 'dp') {
    return <p className="text-sm text-muted-foreground">Esta tela é do DP.</p>
  }

  const { data: registros, error } = await supabase
    .from('solicitacoes')
    .select(SELECT_DP)

  const linhas = ((registros ?? []) as RegistroDp[])
    .map((registro) => mapearLinhaDp(registro))
    .sort(compararAbertos)
  const abertos = linhas.filter((linha) => linha.aberto)
  const aguardando = linhas
    .filter((linha) => linha.aguardando)
    .sort((a, b) => a.referencia.localeCompare(b.referencia))
  const encerrados = linhas
    .filter((linha) => linha.encerrado)
    .sort((a, b) => b.referencia.localeCompare(a.referencia))

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Processos</h1>
        <p className="text-sm text-muted-foreground">
          Abertos, aguardando assinatura, com quem está o processo e há quanto
          tempo. O recibo não é impresso aqui.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar os processos.
        </p>
      ) : (
        <PainelDp
          abertos={abertos}
          aguardando={aguardando}
          encerrados={encerrados}
        />
      )}
    </section>
  )
}
