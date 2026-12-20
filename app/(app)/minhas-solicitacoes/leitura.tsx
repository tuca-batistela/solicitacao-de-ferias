'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { aceitarLeitura } from './actions'

export type Negativa = {
  id: string
  dataEnvioTexto: string
  motivo: string
  leituraTexto: string
}

export function ListaNegativas({ negativas }: { negativas: Negativa[] }) {
  if (negativas.length === 0) return null

  return (
    <div className="flex max-w-xl flex-col gap-3">
      {negativas.map((negativa) => (
        <NegativaCard key={negativa.id} negativa={negativa} />
      ))}
    </div>
  )
}

function NegativaCard({ negativa }: { negativa: Negativa }) {
  const router = useRouter()
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, setPendente] = useState(false)
  const lida = Boolean(negativa.leituraTexto)

  async function aceitar() {
    setPendente(true)
    setErro(null)
    const resultado = await aceitarLeitura(negativa.id)
    setPendente(false)
    if (!resultado.ok) {
      setErro(resultado.erro)
      return
    }
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Negativa de férias</CardTitle>
        <CardDescription>
          Solicitação de {negativa.dataEnvioTexto}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 text-sm">
        <p>Motivo: {negativa.motivo || '—'}</p>
        {lida ? <p>Você aceitou a leitura em {negativa.leituraTexto}.</p> : null}
        {erro ? (
          <p className="text-destructive" role="alert">
            {erro}
          </p>
        ) : null}
      </CardContent>
      {lida ? null : (
        <CardFooter>
          <Button type="button" disabled={pendente} onClick={() => void aceitar()}>
            {pendente ? 'Registrando…' : 'Li e aceito'}
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
