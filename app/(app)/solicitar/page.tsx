import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { FormularioSolicitacao } from './formulario'

export default async function SolicitarPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')
  const papel = await papelDoUsuario()
  if (papel !== 'colaborador') {
    return (
      <p className="text-sm text-muted-foreground">
        Esta tela é do colaborador.
      </p>
    )
  }

  return <FormularioSolicitacao />
}

async function papelDoUsuario() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) redirect('/login')
  const papel = data.user.app_metadata?.papel
  return typeof papel === 'string' ? papel : ''
}
