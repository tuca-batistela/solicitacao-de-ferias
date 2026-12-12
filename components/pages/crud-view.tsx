'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Combobox } from '@/components/ui/combobox'
import { CrudPage } from '@/components/ui/crud-page'
import { type Column } from '@/components/ui/data-table'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { MaskedInput } from '@/components/ui/masked-input'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import { useTransactions } from '@/components/providers/transactions-provider'
import {
  CATEGORIA_LABELS,
  CATEGORIA_OPTIONS,
  TIPO_LABELS,
  TIPO_OPTIONS,
  formatBRL,
  parseCurrencyBRL,
  toCurrencyInput,
  type Transaction,
  type TransactionCategory,
  type TransactionType,
} from '@/lib/finance'
import { cn } from '@/lib/utils'

const columns: Column<Transaction>[] = [
  {
    key: 'descricao',
    header: 'Descrição',
    sortable: true,
    cell: (row) => (
      <span className="font-medium text-foreground">{row.descricao}</span>
    ),
  },
  {
    key: 'tipo',
    header: 'Tipo',
    sortable: true,
    accessor: (row) => TIPO_LABELS[row.tipo],
    cell: (row) => (
      <Badge variant={row.tipo === 'receita' ? 'success' : 'destructive'}>
        {TIPO_LABELS[row.tipo]}
      </Badge>
    ),
  },
  {
    key: 'categoria',
    header: 'Categoria',
    sortable: true,
    accessor: (row) => CATEGORIA_LABELS[row.categoria],
    cell: (row) => (
      <Badge variant="secondary">{CATEGORIA_LABELS[row.categoria]}</Badge>
    ),
  },
  {
    key: 'valor',
    header: 'Valor',
    sortable: true,
    align: 'right',
    accessor: (row) => row.valor,
    cell: (row) => (
      <span
        className={cn(
          'font-medium tabular-nums',
          row.tipo === 'receita' ? 'text-success' : 'text-destructive',
        )}
      >
        {formatBRL(row.valor)}
      </span>
    ),
  },
]

const emptyForm = {
  descricao: '',
  tipo: '' as '' | TransactionType,
  categoria: '' as '' | TransactionCategory,
  valor: '',
}

export function CrudView() {
  const {
    transactions,
    hydrated,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const { toast } = useToast()

  const valorNumerico = parseCurrencyBRL(form.valor)
  const isValid =
    form.descricao.trim() !== '' &&
    form.tipo !== '' &&
    form.categoria !== '' &&
    valorNumerico > 0

  function payload() {
    return {
      descricao: form.descricao.trim(),
      tipo: form.tipo as TransactionType,
      categoria: form.categoria as TransactionCategory,
      valor: valorNumerico,
    }
  }

  function handleNew() {
    setEditingId(null)
    setForm(emptyForm)
  }

  function handleEdit(row: Transaction) {
    setEditingId(row.id)
    setForm({
      descricao: row.descricao,
      tipo: row.tipo,
      categoria: row.categoria,
      valor: toCurrencyInput(row.valor),
    })
  }

  function handleCreate() {
    const created = addTransaction(payload())
    setForm(emptyForm)
    toast({
      title: 'Lançamento criado',
      description: `${created.descricao} foi adicionado.`,
    })
  }

  function handleUpdate() {
    if (editingId === null) return
    const data = payload()
    updateTransaction(editingId, data)
    setEditingId(null)
    setForm(emptyForm)
    toast({
      title: 'Lançamento atualizado',
      description: `${data.descricao} foi salvo.`,
    })
  }

  function handleDelete(row: Transaction) {
    deleteTransaction(row.id)
    toast({
      title: 'Lançamento excluído',
      description: `${row.descricao} foi removido.`,
    })
  }

  if (!hydrated) {
    return (
      <div className="flex min-w-0 flex-col gap-5">
        <Skeleton className="h-10 w-48 rounded-xl" />
        <Skeleton className="h-10 w-full max-w-sm rounded-xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    )
  }

  return (
    <CrudPage<Transaction>
      title="CRUD"
      description="Cadastre receitas e despesas. Os registros ficam salvos no navegador (local storage)."
      data={transactions}
      columns={columns}
      getRowId={(row) => row.id}
      renderCard={(row, actions) => (
        <Card className="h-full">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">
                  {row.descricao}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {CATEGORIA_LABELS[row.categoria]}
                </p>
              </div>
              <Badge variant={row.tipo === 'receita' ? 'success' : 'destructive'}>
                {TIPO_LABELS[row.tipo]}
              </Badge>
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
              <span
                className={cn(
                  'text-lg font-semibold tabular-nums',
                  row.tipo === 'receita' ? 'text-success' : 'text-destructive',
                )}
              >
                {formatBRL(row.valor)}
              </span>
              {actions}
            </div>
          </CardContent>
        </Card>
      )}
      searchPlaceholder="Buscar lançamentos..."
      newLabel="Novo lançamento"
      createTitle="Novo lançamento"
      createDescription="Preencha a descrição, o tipo, a categoria e o valor."
      editTitle="Editar lançamento"
      editDescription="Atualize os dados do lançamento."
      submitDisabled={!isValid}
      onNew={handleNew}
      onCreate={handleCreate}
      onEdit={handleEdit}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
      getDeleteLabel={(row) => row.descricao}
      form={
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="crud-descricao">Descrição</Label>
            <Input
              id="crud-descricao"
              value={form.descricao}
              onChange={(e) =>
                setForm((current) => ({ ...current, descricao: e.target.value }))
              }
              placeholder="Ex.: supermercado, cinema, passagem"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label>Tipo</Label>
              <Combobox
                options={[...TIPO_OPTIONS]}
                value={form.tipo}
                onChange={(value) =>
                  setForm((current) => ({
                    ...current,
                    tipo: value as TransactionType,
                  }))
                }
                placeholder="Receita ou despesa"
                searchPlaceholder="Buscar tipo..."
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Categoria</Label>
              <Combobox
                options={[...CATEGORIA_OPTIONS]}
                value={form.categoria}
                onChange={(value) =>
                  setForm((current) => ({
                    ...current,
                    categoria: value as TransactionCategory,
                  }))
                }
                placeholder="Selecione"
                searchPlaceholder="Buscar categoria..."
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="crud-valor">Valor</Label>
            <MaskedInput
              id="crud-valor"
              mask="currency"
              value={form.valor}
              onValueChange={(value) =>
                setForm((current) => ({ ...current, valor: value }))
              }
              leading="R$"
              placeholder="0,00"
            />
          </div>
        </div>
      }
    />
  )
}
