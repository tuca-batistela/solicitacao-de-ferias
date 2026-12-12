'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  PRAZO_MINIMO_DIAS,
  STATUS_ENVIADO_AO_GESTOR,
  dataMinimaDeSaida,
  erroDeEnvio,
  formatarData,
  hojeNoBrasil,
  type RascunhoSolicitacao,
} from '@/lib/domain/solicitacao'
import { enviarSolicitacao } from './actions'

const VAZIO: RascunhoSolicitacao = {
  nome: '',
  dataEnvio: '',
  falouComEquipe: null,
  dataSaida: '',
  quantidadeDias: '',
}

export function FormularioSolicitacao() {
  const [rascunho, setRascunho] = useState<RascunhoSolicitacao>(VAZIO)
  const [etapa, setEtapa] = useState<'cadastro' | 'confirmacao' | 'enviado'>('cadastro')
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, setPendente] = useState(false)
  const hoje = hojeNoBrasil()
  const minima = dataMinimaDeSaida(hoje)

  function revisar() {
    const falha = erroDeEnvio(rascunho, hojeNoBrasil())
    setErro(falha)
    if (!falha) setEtapa('confirmacao')
  }

  async function confirmar() {
    setPendente(true)
    const resultado = await enviarSolicitacao(rascunho)
    setPendente(false)
    if (!resultado.ok) {
      setErro(resultado.erro)
      setEtapa('cadastro')
      return
    }
    setErro(null)
    setEtapa('enviado')
  }

  if (etapa === 'enviado') {
    return (
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Solicitação enviada</CardTitle>
          <CardDescription>O gestor recebeu este pedido.</CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="soft">{STATUS_ENVIADO_AO_GESTOR}</Badge>
        </CardContent>
        <CardFooter>
          <Link
            href="/minhas-solicitacoes"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Ver minhas solicitações
          </Link>
        </CardFooter>
      </Card>
    )
  }

  if (etapa === 'confirmacao') {
    return (
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Confirmar envio</CardTitle>
          <CardDescription>
            Confira os dados. O envio só acontece depois desta confirmação.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-2 text-sm">
            <Item termo="Quem solicitou" valor={rascunho.nome.trim()} />
            <Item termo="Data da solicitação" valor={formatarData(rascunho.dataEnvio)} />
            <Item
              termo="Falou com a equipe"
              valor={rascunho.falouComEquipe ? 'Sim' : 'Não'}
            />
            <Item termo="Data de saída" valor={formatarData(rascunho.dataSaida)} />
            <Item termo="Quantidade de dias" valor={rascunho.quantidadeDias} />
          </dl>
        </CardContent>
        <CardFooter>
          <Button type="button" disabled={pendente} onClick={() => void confirmar()}>
            {pendente ? 'Enviando…' : 'Confirmar e enviar'}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={pendente}
            onClick={() => setEtapa('cadastro')}
          >
            Voltar
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <form
      className="max-w-xl"
      onSubmit={(event) => {
        event.preventDefault()
        revisar()
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Solicitar férias</CardTitle>
          <CardDescription>
            O prazo mínimo é {PRAZO_MINIMO_DIAS} dias antes do início. A saída
            precisa ser em {formatarData(minima)} ou depois.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Campo label="Quem solicitou" htmlFor="nome">
            <Input
              id="nome"
              value={rascunho.nome}
              onChange={(event) =>
                setRascunho({ ...rascunho, nome: event.target.value })
              }
              required
            />
          </Campo>

          <Campo label="Data da solicitação" htmlFor="data-envio">
            <Input
              id="data-envio"
              type="date"
              value={rascunho.dataEnvio}
              onChange={(event) =>
                setRascunho({ ...rascunho, dataEnvio: event.target.value })
              }
              required
            />
          </Campo>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-medium">
              Falou com a equipe antes de solicitar
            </legend>
            <div className="flex gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="falou"
                  className="size-4 accent-primary"
                  checked={rascunho.falouComEquipe === true}
                  onChange={() =>
                    setRascunho({ ...rascunho, falouComEquipe: true })
                  }
                />
                Sim
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="falou"
                  className="size-4 accent-primary"
                  checked={rascunho.falouComEquipe === false}
                  onChange={() =>
                    setRascunho({ ...rascunho, falouComEquipe: false })
                  }
                />
                Não
              </label>
            </div>
          </fieldset>

          <Campo label="Data de saída" htmlFor="data-saida">
            <Input
              id="data-saida"
              type="date"
              value={rascunho.dataSaida}
              onChange={(event) =>
                setRascunho({ ...rascunho, dataSaida: event.target.value })
              }
              required
            />
          </Campo>

          <Campo label="Quantidade de dias" htmlFor="dias">
            <Input
              id="dias"
              type="number"
              min={1}
              step={1}
              value={rascunho.quantidadeDias}
              onChange={(event) =>
                setRascunho({ ...rascunho, quantidadeDias: event.target.value })
              }
              required
            />
          </Campo>

          {erro ? (
            <p className="text-sm text-destructive" role="alert">
              {erro}
            </p>
          ) : null}
        </CardContent>
        <CardFooter>
          <Button type="submit">Revisar antes de enviar</Button>
        </CardFooter>
      </Card>
    </form>
  )
}

function Campo({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}

function Item({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border py-2">
      <dt className="text-muted-foreground">{termo}</dt>
      <dd className="font-medium">{valor}</dd>
    </div>
  )
}
