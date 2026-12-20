import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_ENVIADO_AO_GESTOR,
  textoAvisoNovaSolicitacao,
} from '@/lib/domain/solicitacao'

export async function AvisoNovaSolicitacao() {
  const supabase = await createClient()
  const { count } = await supabase
    .from('solicitacoes')
    .select('id', { count: 'exact', head: true })
    .eq('status', STATUS_ENVIADO_AO_GESTOR)

  if (!count) return null

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
      <p className="text-sm">{textoAvisoNovaSolicitacao(count)}</p>
      <Link
        href="/avisos"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Ver o aviso
      </Link>
    </div>
  )
}
