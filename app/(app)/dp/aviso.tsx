import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_ABERTOS_DP,
  STATUS_APROVADO_PELO_GESTOR,
  hojeNoBrasil,
  prazoRespostaNoFim,
  textoAvisoPendenteDp,
  textoAvisoPrazoDp,
} from '@/lib/domain/solicitacao'

type AvisoLinha = {
  status: string | null
  data_envio: string | null
  data_aceite_prazo: string | null
}

export async function AvisoDp() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('solicitacoes')
    .select('status, data_envio, data_aceite_prazo')

  const linhas = (data ?? []) as AvisoLinha[]
  const hoje = hojeNoBrasil()
  const pendentes = linhas.filter(
    (linha) => linha.status === STATUS_APROVADO_PELO_GESTOR,
  ).length
  const prazos = linhas.filter(
    (linha) =>
      !!linha.status &&
      (STATUS_ABERTOS_DP as readonly string[]).includes(linha.status) &&
      !linha.data_aceite_prazo &&
      prazoRespostaNoFim(linha.data_envio, hoje),
  ).length

  if (!pendentes && !prazos) return null

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
      <div className="flex flex-col gap-1">
        {pendentes ? (
          <p className="text-sm">{textoAvisoPendenteDp(pendentes)}</p>
        ) : null}
        {prazos ? <p className="text-sm">{textoAvisoPrazoDp(prazos)}</p> : null}
      </div>
      <Link
        href="/avisos-dp"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Ver os avisos
      </Link>
    </div>
  )
}
