'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import {
  chamarParaAssinar,
  encerrarProcesso,
  iniciarAtendimento,
} from '../dp/actions'

export function AcoesDp({
  id,
  nome,
  iniciar,
  chamar,
  encerrar,
  bloqueio,
}: {
  id: string
  nome: string
  iniciar: boolean
  chamar: boolean
  encerrar: boolean
  bloqueio: string
}) {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, setPendente] = useState(false)

  async function executar(acao: () => Promise<{ ok: true } | { ok: false; erro: string }>) {
    setPendente(true)
    setErro(null)
    const resultado = await acao()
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
      {bloqueio ? <p className="text-sm text-muted-foreground">{bloqueio}</p> : null}
      {iniciar ? (
        <Button
          type="button"
          size="sm"
          disabled={pendente}
          onClick={() => void executar(() => iniciarAtendimento(id))}
        >
          {pendente ? 'Iniciando…' : 'Iniciar atendimento'}
        </Button>
      ) : null}
      {chamar ? (
        <Button
          type="button"
          size="sm"
          disabled={pendente}
          onClick={() => void executar(() => chamarParaAssinar(id))}
        >
          {pendente ? 'Registrando…' : 'Chamar para assinar'}
        </Button>
      ) : null}
      {encerrar ? (
        <Button
          type="button"
          size="sm"
          disabled={pendente}
          onClick={() => {
            setErro(null)
            setAberto(true)
          }}
        >
          Encerrar
        </Button>
      ) : null}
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
        title="Encerrar o processo"
        description={`O processo de ${nome} fica com status encerrado. O recibo não é impresso neste sistema.`}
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
              disabled={pendente}
              onClick={() => void executar(() => encerrarProcesso(id))}
            >
              {pendente ? 'Encerrando…' : 'Confirmar encerramento'}
            </Button>
          </>
        }
      >
        {erro ? (
          <p className="text-sm text-destructive" role="alert">
            {erro}
          </p>
        ) : null}
      </Dialog>
    </div>
  )
}
