'use client'

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  STATUS_AGUARDANDO_ASSINATURA,
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_ENCERRADO,
} from '@/lib/domain/solicitacao'
import type { LinhaDp } from '../dp/linha'
import { AcoesDp } from './acoes'

export function PainelDp({
  abertos,
  aguardando,
  encerrados,
}: {
  abertos: LinhaDp[]
  aguardando: LinhaDp[]
  encerrados: LinhaDp[]
}) {
  return (
    <div className="flex flex-col gap-8">
      <Grupo
        titulo="Abertos"
        descricao="Pendentes de iniciar, em atendimento e aguardando assinatura."
        linhas={abertos}
        vazio="Nenhum processo aberto."
        agir
      />
      <Grupo
        titulo="Aguardando assinatura"
        descricao="O colaborador foi chamado para assinar. O recibo não é impresso aqui."
        linhas={aguardando}
        vazio="Nenhum processo aguardando assinatura."
        agir
      />
      <Grupo
        titulo="Encerrados"
        descricao="Processos confirmados com status encerrado."
        linhas={encerrados}
        vazio="Nenhum processo encerrado."
      />
    </div>
  )
}

function Grupo({
  titulo,
  descricao,
  linhas,
  vazio,
  agir = false,
}: {
  titulo: string
  descricao: string
  linhas: LinhaDp[]
  vazio: string
  agir?: boolean
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold tracking-tight">{titulo}</h2>
        <p className="text-sm text-muted-foreground">{descricao}</p>
      </div>
      {linhas.length === 0 ? (
        <p className="text-sm text-muted-foreground">{vazio}</p>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {linhas.map((linha) => (
            <Cartao key={linha.id} linha={linha} agir={agir} />
          ))}
        </div>
      )}
    </section>
  )
}

function variante(status: string) {
  if (status === STATUS_ENCERRADO) return 'success' as const
  if (status === STATUS_AGUARDANDO_ASSINATURA) return 'warning' as const
  if (status === STATUS_APROVADO_PELO_GESTOR) return 'soft' as const
  return 'secondary' as const
}

function Cartao({ linha, agir }: { linha: LinhaDp; agir: boolean }) {
  const mostraAcao = agir && (linha.iniciar || linha.chamar || linha.encerrar || linha.bloqueio)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{linha.nome}</CardTitle>
        <CardDescription>
          {linha.encerrado
            ? `Encerrado em ${linha.confirmadoTexto}`
            : `Saída em ${linha.saidaTexto}, ${linha.dias} dias`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-1 text-sm">
        {linha.encerrado ? null : (
          <>
            <p>Com quem: {linha.comQuem}</p>
            {linha.iniciadoPor ? <p>Iniciado por {linha.iniciadoPor}</p> : null}
            <p>Há quanto tempo: {linha.tempo}</p>
          </>
        )}
        {linha.encerrado && linha.iniciadoPor ? (
          <p>Iniciado por {linha.iniciadoPor}</p>
        ) : null}
        <Badge variant={variante(linha.status)}>{linha.status}</Badge>
      </CardContent>
      {mostraAcao ? (
        <CardFooter>
          <AcoesDp
            id={linha.id}
            nome={linha.nome}
            iniciar={linha.iniciar}
            chamar={linha.chamar}
            encerrar={linha.encerrar}
            bloqueio={linha.bloqueio}
          />
        </CardFooter>
      ) : null}
    </Card>
  )
}
