import { maskCurrencyBRL } from '@/lib/masks'

export const TRANSACTIONS_STORAGE_KEY = 'sistema-financeiro:transacoes'

export type TransactionType = 'receita' | 'despesa'
export type TransactionCategory = 'alimentacao' | 'diversao' | 'viagem'

export type Transaction = {
  id: number
  descricao: string
  tipo: TransactionType
  categoria: TransactionCategory
  valor: number
}

export const TIPO_OPTIONS = [
  { value: 'receita', label: 'Receita' },
  { value: 'despesa', label: 'Despesa' },
] as const

export const CATEGORIA_OPTIONS = [
  { value: 'alimentacao', label: 'Alimentação' },
  { value: 'diversao', label: 'Diversão' },
  { value: 'viagem', label: 'Viagem' },
] as const

export const TIPO_LABELS: Record<TransactionType, string> = {
  receita: 'Receita',
  despesa: 'Despesa',
}

export const CATEGORIA_LABELS: Record<TransactionCategory, string> = {
  alimentacao: 'Alimentação',
  diversao: 'Diversão',
  viagem: 'Viagem',
}

export const SEED_TRANSACTIONS: Transaction[] = [
  {
    id: 1,
    descricao: 'Supermercado da semana',
    tipo: 'despesa',
    categoria: 'alimentacao',
    valor: 286.45,
  },
  {
    id: 2,
    descricao: 'Reembolso do almoço',
    tipo: 'receita',
    categoria: 'alimentacao',
    valor: 52.0,
  },
  {
    id: 3,
    descricao: 'Cinema e pipoca',
    tipo: 'despesa',
    categoria: 'diversao',
    valor: 68.9,
  },
  {
    id: 4,
    descricao: 'Venda de ingresso',
    tipo: 'receita',
    categoria: 'diversao',
    valor: 120.0,
  },
  {
    id: 5,
    descricao: 'Passagem aérea',
    tipo: 'despesa',
    categoria: 'viagem',
    valor: 890.0,
  },
  {
    id: 6,
    descricao: 'Cashback da viagem',
    tipo: 'receita',
    categoria: 'viagem',
    valor: 150.0,
  },
]

export function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function parseCurrencyBRL(masked: string) {
  const digits = masked.replace(/\D/g, '')
  if (!digits) return 0
  return Number(digits) / 100
}

export function toCurrencyInput(value: number) {
  if (!value) return ''
  return maskCurrencyBRL(String(Math.round(value * 100)))
}

function isTransactionType(value: unknown): value is TransactionType {
  return value === 'receita' || value === 'despesa'
}

function isTransactionCategory(value: unknown): value is TransactionCategory {
  return value === 'alimentacao' || value === 'diversao' || value === 'viagem'
}

export function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'number' &&
    typeof item.descricao === 'string' &&
    isTransactionType(item.tipo) &&
    isTransactionCategory(item.categoria) &&
    typeof item.valor === 'number' &&
    Number.isFinite(item.valor)
  )
}

export function loadTransactions(): Transaction[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(TRANSACTIONS_STORAGE_KEY)
    if (!raw) {
      window.localStorage.setItem(
        TRANSACTIONS_STORAGE_KEY,
        JSON.stringify(SEED_TRANSACTIONS),
      )
      return SEED_TRANSACTIONS
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return SEED_TRANSACTIONS
    return parsed.filter(isTransaction)
  } catch {
    return SEED_TRANSACTIONS
  }
}

export function saveTransactions(transactions: Transaction[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(
    TRANSACTIONS_STORAGE_KEY,
    JSON.stringify(transactions),
  )
}
