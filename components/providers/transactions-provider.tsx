'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  loadTransactions,
  saveTransactions,
  type Transaction,
} from '@/lib/finance'

type TransactionsContextValue = {
  transactions: Transaction[]
  hydrated: boolean
  addTransaction: (input: Omit<Transaction, 'id'>) => Transaction
  updateTransaction: (id: number, input: Omit<Transaction, 'id'>) => void
  deleteTransaction: (id: number) => void
}

const TransactionsContext = createContext<TransactionsContextValue | null>(null)

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setTransactions(loadTransactions())
    setHydrated(true)
  }, [])

  const persist = useCallback(
    (updater: (prev: Transaction[]) => Transaction[]) => {
      setTransactions((prev) => {
        const next = updater(prev)
        saveTransactions(next)
        return next
      })
    },
    [],
  )

  const addTransaction = useCallback(
    (input: Omit<Transaction, 'id'>) => {
      const created: Transaction = { ...input, id: Date.now() }
      persist((prev) => [created, ...prev])
      return created
    },
    [persist],
  )

  const updateTransaction = useCallback(
    (id: number, input: Omit<Transaction, 'id'>) => {
      persist((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...input } : item)),
      )
    },
    [persist],
  )

  const deleteTransaction = useCallback(
    (id: number) => {
      persist((prev) => prev.filter((item) => item.id !== id))
    },
    [persist],
  )

  const value = useMemo(
    () => ({
      transactions,
      hydrated,
      addTransaction,
      updateTransaction,
      deleteTransaction,
    }),
    [transactions, hydrated, addTransaction, updateTransaction, deleteTransaction],
  )

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionsContext)
  if (!context) {
    throw new Error('useTransactions deve ser usado dentro de TransactionsProvider')
  }
  return context
}
