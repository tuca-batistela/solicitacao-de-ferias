import { createClient } from '@supabase/supabase-js'

const url = required('NEXT_PUBLIC_SUPABASE_URL')
const serviceRole = required('SUPABASE_SERVICE_ROLE_KEY')

const contas = [
  conta('admin', 'SEED_ADMIN_EMAIL', 'SEED_ADMIN_PASSWORD'),
  conta('colaborador', 'SEED_COLABORADOR_EMAIL', 'SEED_COLABORADOR_PASSWORD'),
  conta('gestor', 'SEED_GESTOR_EMAIL', 'SEED_GESTOR_PASSWORD'),
  conta('dp', 'SEED_DP_EMAIL', 'SEED_DP_PASSWORD'),
]

const supabase = createClient(url, serviceRole, {
  auth: { autoRefreshToken: false, persistSession: false },
})

for (const item of contas) {
  const existing = await findUser(item.email)
  if (existing) {
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      app_metadata: { ...existing.app_metadata, papel: item.papel },
    })
    if (error) {
      fail(`${item.papel}: ${error.message}`)
    }
    console.log(`${item.papel}: já existia, papel gravado, senha mantida`)
    continue
  }

  const { error } = await supabase.auth.admin.createUser({
    email: item.email,
    password: item.password,
    email_confirm: true,
    app_metadata: { papel: item.papel },
  })
  if (error) {
    fail(`${item.papel}: ${error.message}`)
  }
  console.log(`${item.papel}: criado`)
}

function conta(papel, emailKey, passwordKey) {
  return {
    papel,
    email: required(emailKey),
    password: required(passwordKey),
  }
}

function required(name) {
  const value = process.env[name]
  if (!value) {
    fail(`Defina ${name} no ambiente.`)
  }
  return value
}

async function findUser(email) {
  let page = 1
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage: 200,
    })
    if (error) {
      fail(error.message)
    }
    const found = data.users.find(
      (user) => user.email?.toLowerCase() === email.toLowerCase(),
    )
    if (found) {
      return found
    }
    if (data.users.length < 200) {
      return null
    }
    page += 1
  }
}

function fail(message) {
  console.error(message)
  process.exit(1)
}
