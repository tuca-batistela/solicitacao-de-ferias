'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { aceitarAvisoPrazo } from '../dp/actions'

export function AceitePrazo() {
  const router = useRouter()
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, setPendente] = useState(false)

  async function aceitar() {
    setPendente(true)
    setErro(null)
    const resultado = await aceitarAvisoPrazo()
    setPendente(false)
    if (!resultado.ok) {
      setErro(resultado.erro)
      return
    }
    router.refresh()
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button type="button" size="sm" disabled={pendente} onClick={() => void aceitar()}>
        {pendente ? 'Registrando…' : 'Aceitar aviso'}
      </Button>
      {erro ? (
        <p className="text-sm text-destructive" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  )
}
