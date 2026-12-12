import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    requiredEnv('NEXT_PUBLIC_SUPABASE_URL'),
    requiredEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
  )
}

function requiredEnv(name: string) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Defina ${name} no ambiente.`)
  }
  return value
}
