import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) redirect('/login')

  if (data.user.app_metadata?.papel === 'colaborador') {
    redirect('/solicitar')
  }

  if (data.user.app_metadata?.papel === 'gestor') {
    redirect('/recebidas')
  }

  if (data.user.app_metadata?.papel === 'dp') {
    redirect('/processos')
  }

  if (data.user.app_metadata?.papel === 'admin') {
    return (
      <section className="flex max-w-xl flex-col gap-3">
        <h1 className="text-lg font-semibold tracking-tight">Administração</h1>
        <p className="text-sm text-muted-foreground">
          O administrador entra no sistema. Colaborador, gestor e DP usam os
          usuários criados pelo seed. Não há cadastro aberto.
        </p>
      </section>
    )
  }

  return (
    <p className="text-sm text-muted-foreground">
      Esta conta não tem um papel de acesso.
    </p>
  )
}
