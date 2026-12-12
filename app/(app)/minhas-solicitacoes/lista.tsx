'use client'

import { Badge } from '@/components/ui/badge'
import { DataTable, type Column } from '@/components/ui/data-table'

export type SolicitacaoLinha = {
  id: string
  dataEnvio: string
  dataEnvioTexto: string
  status: string
  tempo: string
  dias: number
}

const COLUNAS: Column<SolicitacaoLinha>[] = [
  {
    key: 'dataEnvio',
    header: 'Data de envio',
    sortable: true,
    accessor: (row) => row.dataEnvio,
    cell: (row) => row.dataEnvioTexto,
    width: 180,
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    width: 240,
    cell: (row) => <Badge variant="soft">{row.status}</Badge>,
  },
  {
    key: 'tempo',
    header: 'Tempo decorrido',
    sortable: true,
    accessor: (row) => row.dias,
    cell: (row) => row.tempo,
    width: 180,
  },
]

export function ListaSolicitacoes({ linhas }: { linhas: SolicitacaoLinha[] }) {
  return (
    <DataTable
      columns={COLUNAS}
      data={linhas}
      searchPlaceholder="Buscar nas minhas solicitações"
      pageSize={8}
    />
  )
}
