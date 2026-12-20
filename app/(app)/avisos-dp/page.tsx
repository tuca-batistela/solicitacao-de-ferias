import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { STATUS_APROVADO_PELO_GESTOR } from '@/lib/domain/solicitacao'
import {
  SELECT_DP,
  mapearLinhaDp,
  type RegistroDp,
} from '../dp/linha'
import { AceitePrazo } from './aceite'

export default async function AvisosDpPage() {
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

  const linhas = ((registros ?? []) as RegistroDp[]).map((registro) =>
    mapearLinhaDp(registro),
  )
  const pendentes = linhas
    .filter((linha) => linha.status === STATUS_APROVADO_PELO_GESTOR)
    .sort((a, b) => a.referencia.localeCompare(b.referencia))
  const prazos = linhas
    .filter((linha) => linha.aceitar)
    .sort((a, b) => a.prazo.localeCompare(b.prazo))

  return (
    <section className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Avisos</h1>
        <p className="text-sm text-muted-foreground">
          Processos que ainda não começaram a ser atendidos e os que estão no
          fim do prazo de resposta.
        </p>
      </div>
      {error ? (
        <p className="text-sm text-destructive">
          Não foi possível consultar os avisos.
        </p>
      ) : (
        <>
          <Grupo
            titulo="Ainda não iniciados"
            vazio="Nenhum processo pendente de iniciar."
            quantidade={pendentes.length}
          >
            {pendentes.map((linha) => (
              <article
                key={linha.id}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-sm"
              >
                <p className="font-medium">{linha.nome}</p>
                <p className="text-muted-foreground">
                  Aprovado em {linha.aprovadoTexto}. Saída em {linha.saidaTexto}.
                </p>
                <p>Ainda não iniciado.</p>
              </article>
            ))}
          </Grupo>
          <Grupo
            titulo="Prazo de resposta"
            vazio="Nenhum processo perto de encerrar o prazo."
            quantidade={prazos.length}
          >
            {prazos.map((linha) => (
              <article
                key={linha.id}
                className="rounded-2xl border border-border bg-card px-4 py-3 text-sm"
              >
                <p className="font-medium">{linha.nome}</p>
                <p className="text-muted-foreground">
                  Prazo final {linha.prazoTexto}. Status: {linha.status}.
                </p>
              </article>
            ))}
            {prazos.length > 0 ? <AceitePrazo /> : null}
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
