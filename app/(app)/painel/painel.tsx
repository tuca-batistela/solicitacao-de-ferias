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
import { STATUS_APROVADO_PELO_GESTOR } from '@/lib/domain/solicitacao'
import { Decisao } from '../gestor/decisao'
import type { LinhaGestor } from '../gestor/linha'

export function PainelGestor({
  pendentes,
  aprovadas,
  urgentes,
}: {
  pendentes: LinhaGestor[]
  aprovadas: LinhaGestor[]
  urgentes: LinhaGestor[]
}) {
  return (
    <div className="flex flex-col gap-8">
      <Grupo
        titulo="Preciso aprovar"
        descricao="Pendentes, da solicitação mais antiga para a mais nova."
        linhas={pendentes}
        vazio="Nenhuma solicitação para aprovar."
        decidir
      />
      <Grupo
        titulo="Aprovadas"
        descricao="Solicitações que você já aceitou."
        linhas={aprovadas}
        vazio="Nenhuma solicitação aprovada."
      />
      <Grupo
        titulo="Mais urgentes"
        descricao="Pendentes pela data de solicitação, da mais antiga para a mais nova. O prazo final é 10 dias depois dessa data."
        linhas={urgentes}
        vazio="Nenhuma solicitação urgente."
        prazo
      />
    </div>
  )
}

function Grupo({
  titulo,
  descricao,
  linhas,
  vazio,
  decidir = false,
  prazo = false,
}: {
  titulo: string
  descricao: string
  linhas: LinhaGestor[]
  vazio: string
  decidir?: boolean
  prazo?: boolean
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
            <Cartao
              key={linha.id}
              linha={linha}
              decidir={decidir}
              prazo={prazo}
            />
          ))}
        </div>
      )}
    </section>
  )
}

function Cartao({
  linha,
  decidir,
  prazo,
}: {
  linha: LinhaGestor
  decidir: boolean
  prazo: boolean
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{linha.nome}</CardTitle>
        <CardDescription>
          {prazo
            ? `Prazo final ${linha.prazoTexto}`
            : `Solicitação em ${linha.dataEnvioTexto}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-1 text-sm">
        <p>Data da solicitação: {linha.dataEnvioTexto}</p>
        <p>Prazo final: {linha.prazoTexto}</p>
        <p>
          Saída em {linha.saidaTexto}, {linha.dias} dias
        </p>
        <p>Falou com a equipe: {linha.equipe}</p>
        {linha.status === STATUS_APROVADO_PELO_GESTOR && linha.respostaTexto ? (
          <p>Respondida em {linha.respostaTexto}</p>
        ) : null}
        <Badge variant={linha.pendente ? 'soft' : 'success'}>{linha.status}</Badge>
      </CardContent>
      {decidir && linha.pendente ? (
        <CardFooter>
          <Decisao id={linha.id} />
        </CardFooter>
      ) : null}
    </Card>
  )
}
