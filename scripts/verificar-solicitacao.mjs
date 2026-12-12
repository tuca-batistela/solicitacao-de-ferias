import { createClient } from '@supabase/supabase-js'

const url = required('NEXT_PUBLIC_SUPABASE_URL')
const serviceRole = required('SUPABASE_SERVICE_ROLE_KEY')

const prova = {
  data_envio: '2026-12-12',
  nome: 'Prova de persistência',
  data_saida_ferias: '2027-01-15',
  quantidade_dias: 10,
  falou_com_equipe: true,
  status: 'enviado para o gestor',
}

const supabase = createClient(url, serviceRole, {
  auth: { autoRefreshToken: false, persistSession: false },
})

const { data: existentes, error: leitura } = await supabase
  .from('solicitacoes')
  .select(
    'id, data_envio, nome, data_saida_ferias, quantidade_dias, falou_com_equipe, status',
  )
  .eq('nome', prova.nome)
  .limit(1)

if (leitura) {
  fail(leitura.message)
}

let row = existentes?.[0]

if (!row) {
  const { data, error } = await supabase
    .from('solicitacoes')
    .insert(prova)
    .select(
      'id, data_envio, nome, data_saida_ferias, quantidade_dias, falou_com_equipe, status',
    )
    .single()
  if (error) {
    fail(error.message)
  }
  row = data
}

const campos = [
  'data_envio',
  'nome',
  'data_saida_ferias',
  'quantidade_dias',
  'falou_com_equipe',
  'status',
]

for (const campo of campos) {
  if (row[campo] !== prova[campo]) {
    fail(`${campo}: esperado ${prova[campo]}, veio ${row[campo]}`)
  }
}

console.log(`solicitação persistida: ${row.id} status=${row.status}`)

function required(name) {
  const value = process.env[name]
  if (!value) {
    fail(`Defina ${name} no ambiente.`)
  }
  return value
}

function fail(message) {
  console.error(message)
  process.exit(1)
}
