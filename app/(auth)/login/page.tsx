'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setInfo(null)
    setPending(true)

    try {
      const supabase = createClient()
      const { error: signError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signError) {
        setError('E-mail ou senha incorretos.')
        return
      }
    } catch {
      setError('O acesso ainda não está configurado.')
      return
    } finally {
      setPending(false)
    }

    router.push('/')
    router.refresh()
  }

  async function onReset() {
    setError(null)
    setInfo(null)

    if (!email) {
      setError('Informe o e-mail para receber o link de redefinição.')
      return
    }

    setPending(true)
    try {
      const supabase = createClient()
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/auth/atualizar-senha`,
        },
      )

      if (resetError) {
        setError('Não foi possível enviar o e-mail de redefinição.')
        return
      }
    } catch {
      setError('O acesso ainda não está configurado.')
      return
    } finally {
      setPending(false)
    }

    setInfo('Se o e-mail existir, o link de redefinição foi enviado.')
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4">
      <form
        onSubmit={onSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold tracking-tight">Entrar</h1>
          <p className="text-sm text-muted-foreground">
            Use o usuário criado pelo administrador.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {info ? <p className="text-sm text-muted-foreground">{info}</p> : null}

        <Button type="submit" disabled={pending}>
          Entrar
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={pending}
          onClick={() => void onReset()}
        >
          Esqueci minha senha
        </Button>
      </form>
    </main>
  )
}
