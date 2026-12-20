import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  STATUS_ENVIADO_AO_GESTOR,
  compararRecebidas,
} from '@/lib/domain/solicitacao'
import { mapearLinha, type RegistroGestor } from '../gestor/linha'

export default async function AvisosPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  const user = data.user
  if (!user) redirect('/login')

  if (user.app_metadata?.papel !== 'gestor') {
    return <p className="text-sm text-muted-foreground">Esta tela é do gestor.</p>
  }

  const { data: registros, error } = await supabase
    .from('solicitacoes')
    .select(
      'id, nome, data_envio, data_saida_ferias, quantidade_dias, falou_com_equipe, status, data_resposta, motivo_recusa, data_leitura',
    )

  const linhas = ((registros ?? []) as RegistroGestor[])
    .map((registro) => mapearLinha(registro))
    .sort(compararRecebidas)
  const novas = linhas.filter((linha) => linha.status === STATUS_ENVIADO_AO_GESTOR)
  const lidas = linhas
    .filter((linha) => linha.leitura)
    .sort((a, b) => b.leitura.localeCompare(a.leitura))

  return (
    <section className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Avisos</h1>
        <p className="text-sm text-muted-foreground">
          Solicitações que acabaram de chegar e negativas que o colaborador já leu.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar os avisos.
        </p>
      ) : (
        <>
          <Grupo titulo="Novas solicitações" vazio="Nenhuma solicitação nova." quantidade={novas.length}>
            {novas.map((linha) => (
              <article
                key={linha.id}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-sm"
              >
                <p className="font-medium">{linha.nome}</p>
                <p className="text-muted-foreground">
                  Solicitação em {linha.dataEnvioTexto}. Prazo final {linha.prazoTexto}.
                </p>
              </article>
            ))}
          </Grupo>
          <Grupo titulo="Negativas lidas" vazio="Nenhuma negativa lida." quantidade={lidas.length}>
            {lidas.map((linha) => (
              <article
                key={linha.id}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-sm"
              >
                <p className="font-medium">{linha.nome}</p>
                <p>Lida em {linha.leituraTexto}</p>
                {linha.motivo ? (
                  <p className="text-muted-foreground">Motivo: {linha.motivo}</p>
                ) : null}
              </article>
            ))}
          </Grupo>
        </>
      )}
    </section>
  )
}

function Grupo({
  titulo,
  vazio,
  quantidade,
  children,
}: {
  titulo: string
  vazio: string
  quantidade: number
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold tracking-tight">{titulo}</h2>
      {quantidade === 0 ? (
        <p className="text-sm text-muted-foreground">{vazio}</p>
      ) : (
        <div className="flex flex-col gap-3">{children}</div>
      )}
    </section>
  )
}
