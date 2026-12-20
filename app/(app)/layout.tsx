import { redirect } from 'next/navigation'
import { AppShell } from '@/components/layout/app-shell'
import { createClient } from '@/lib/supabase/server'
import { AvisoDp } from './dp/aviso'
import { AvisoNovaSolicitacao } from './gestor/aviso'
import { NAV_COLABORADOR, NAV_DP, NAV_GESTOR } from '@/lib/nav'

const PAPEL_LABEL: Record<string, string> = {
  admin: 'Admin',
  colaborador: 'Colaborador',
  gestor: 'Gestor',
  dp: 'DP',
}

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    redirect('/login')
  }

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user) {
    redirect('/login')
  }

  const papel = user.app_metadata?.papel
  const papelId = typeof papel === 'string' ? papel : ''
  const userRole = PAPEL_LABEL[papelId] ?? papelId

  return (
    <AppShell
      userName={user.email ?? 'Usuário'}
      userRole={userRole}
      sections={
        papelId === 'colaborador'
          ? NAV_COLABORADOR
          : papelId === 'gestor'
            ? NAV_GESTOR
            : papelId === 'dp'
              ? NAV_DP
              : []
      }
    >
      {papelId === 'gestor' ? <AvisoNovaSolicitacao /> : null}
      {papelId === 'dp' ? <AvisoDp /> : null}
      {children}
    </AppShell>
  )
}
