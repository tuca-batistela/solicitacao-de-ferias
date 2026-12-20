'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { MOTIVOS_RECUSA, type MotivoRecusa } from '@/lib/domain/solicitacao'
import { aceitarSolicitacao, recusarSolicitacao } from './actions'

export function Decisao({ id }: { id: string }) {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  const [motivo, setMotivo] = useState<MotivoRecusa | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, setPendente] = useState(false)

  async function aceitar() {
    setPendente(true)
    setErro(null)
    const resultado = await aceitarSolicitacao(id)
    setPendente(false)
    if (!resultado.ok) {
      setErro(resultado.erro)
      return
    }
    router.refresh()
  }

  async function recusar() {
    if (!motivo) {
      setErro('Escolha o motivo da recusa.')
      return
    }
    setPendente(true)
    setErro(null)
    const resultado = await recusarSolicitacao(id, motivo)
    setPendente(false)
    if (!resultado.ok) {
      setErro(resultado.erro)
      return
    }
    setAberto(false)
    router.refresh()
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" disabled={pendente} onClick={() => void aceitar()}>
          Aceitar
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={pendente}
          onClick={() => {
            setMotivo(null)
            setErro(null)
            setAberto(true)
          }}
        >
          Recusar
        </Button>
      </div>
      {erro && !aberto ? (
        <p className="text-sm text-destructive" role="alert">
          {erro}
        </p>
      ) : null}
      <Dialog
        open={aberto}
        onClose={() => {
          if (!pendente) setAberto(false)
        }}
        title="Motivo da recusa"
        description="A recusa só é gravada com um destes motivos."
        tone="destructive"
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              disabled={pendente}
              onClick={() => setAberto(false)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="destructive-solid"
              disabled={pendente || !motivo}
              onClick={() => void recusar()}
            >
              {pendente ? 'Recusando…' : 'Confirmar recusa'}
            </Button>
          </>
        }
      >
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Motivo</legend>
          {MOTIVOS_RECUSA.map((opcao) => (
            <label key={opcao} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={`motivo-${id}`}
                className="size-4 accent-primary"
                checked={motivo === opcao}
                onChange={() => {
                  setMotivo(opcao)
                  setErro(null)
                }}
              />
              {opcao}
            </label>
          ))}
        </fieldset>
        {erro ? (
          <p className="mt-3 text-sm text-destructive" role="alert">
            {erro}
          </p>
        ) : null}
      </Dialog>
    </div>
  )
}
