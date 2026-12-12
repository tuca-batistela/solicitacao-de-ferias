'use client'

import { useMemo } from 'react'
import { ArrowDownRight, ArrowUpRight, DollarSign } from '@/components/ui/icons'
import { PageHeader } from '@/components/showcase'
import { useTransactions } from '@/components/providers/transactions-provider'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChartH, DonutChart } from '@/components/ui/charts'
import { type Column, DataTable } from '@/components/ui/data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { StatCard } from '@/components/ui/stat-card'
import {
  CATEGORIA_LABELS,
  TIPO_LABELS,
  formatBRL,
  type Transaction,
  type TransactionCategory,
} from '@/lib/finance'
import { cn } from '@/lib/utils'

const recentColumns: Column<Transaction>[] = [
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
        {row.tipo === 'receita' ? '+' : '−'} {formatBRL(row.valor)}
      </span>
    ),
  },
]

export function DashboardView() {
  const { transactions, hydrated } = useTransactions()

  const summary = useMemo(() => {
    const receitas = transactions
      .filter((item) => item.tipo === 'receita')
      .reduce((total, item) => total + item.valor, 0)
    const despesas = transactions
      .filter((item) => item.tipo === 'despesa')
      .reduce((total, item) => total + item.valor, 0)

    const byCategory = (
      Object.keys(CATEGORIA_LABELS) as TransactionCategory[]
    ).map((categoria) => ({
      categoria: CATEGORIA_LABELS[categoria],
      valor: transactions
        .filter((item) => item.categoria === categoria)
        .reduce((total, item) => total + item.valor, 0),
    }))

    return {
      receitas,
      despesas,
      saldo: receitas - despesas,
      byCategory: byCategory.filter((item) => item.valor > 0),
      byType: [
        { tipo: 'Receita', valor: receitas },
        { tipo: 'Despesa', valor: despesas },
      ].filter((item) => item.valor > 0),
      recent: transactions.slice(0, 8),
    }
  }, [transactions])

  if (!hydrated) {
    return (
      <div className="flex min-w-0 flex-col gap-6">
        <Skeleton className="h-10 w-56 rounded-xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Acompanhe receitas, despesas e o saldo a partir dos lançamentos salvos neste dispositivo."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Receitas"
          value={summary.receitas}
          prefix="R$ "
          decimals={2}
          icon={<ArrowUpRight className="size-5" />}
        />
        <StatCard
          label="Despesas"
          value={summary.despesas}
          prefix="R$ "
          decimals={2}
          icon={<ArrowDownRight className="size-5" />}
        />
        <StatCard
          label="Saldo"
          value={summary.saldo}
          prefix="R$ "
          decimals={2}
          icon={<DollarSign className="size-5" />}
        />
      </div>

      {transactions.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="font-medium text-foreground">Nenhum lançamento ainda</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Use o menu CRUD para cadastrar receitas e despesas. Os dados ficam
            salvos no navegador.
          </p>
        </Card>
      ) : (
        <>
          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <Card className="min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">Receitas x Despesas</CardTitle>
                <CardDescription>Totais por tipo de lançamento</CardDescription>
              </CardHeader>
              <CardContent className="min-w-0">
                {summary.byType.length > 0 ? (
                  <BarChartH data={summary.byType} yKey="tipo" valueKey="valor" />
                ) : (
                  <EmptyChart />
                )}
              </CardContent>
            </Card>

            <Card className="min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">Por categoria</CardTitle>
                <CardDescription>
                  Alimentação, diversão e viagem
                </CardDescription>
              </CardHeader>
              <CardContent className="min-w-0">
                {summary.byCategory.length > 0 ? (
                  <DonutChart
                    data={summary.byCategory}
                    nameKey="categoria"
                    valueKey="valor"
                  />
                ) : (
                  <EmptyChart />
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="min-w-0 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-base">Últimos lançamentos</CardTitle>
              <CardDescription>
                Os registros mais recentes cadastrados no CRUD
              </CardDescription>
            </CardHeader>
            <CardContent className="min-w-0">
              <DataTable
                columns={recentColumns}
                data={summary.recent}
                searchable={false}
                pageSize={8}
              />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

function EmptyChart() {
  return (
    <div className="grid h-[280px] place-items-center text-sm text-muted-foreground">
      Sem dados para exibir.
    </div>
  )
}
