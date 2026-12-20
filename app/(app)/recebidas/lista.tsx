'use client'

import { Badge } from '@/components/ui/badge'
import { DataTable, type Column } from '@/components/ui/data-table'
import {
  STATUS_APROVADO_PELO_GESTOR,
  STATUS_RECUSADO_PELO_GESTOR,
} from '@/lib/domain/solicitacao'
import { Decisao } from '../gestor/decisao'
import type { LinhaGestor } from '../gestor/linha'

function selo(status: string) {
  if (status === STATUS_APROVADO_PELO_GESTOR) return 'success' as const
  if (status === STATUS_RECUSADO_PELO_GESTOR) return 'destructive' as const
  return 'soft' as const
}

const COLUNAS: Column<LinhaGestor>[] = [
  {
    key: 'nome',
    header: 'Quem solicitou',
    sortable: true,
    width: 180,
  },
  {
    key: 'dataEnvio',
    header: 'Data da solicitação',
    sortable: true,
    accessor: (row) => row.dataEnvio,
    cell: (row) => row.dataEnvioTexto,
    width: 170,
  },
  {
    key: 'prazo',
    header: 'Prazo final',
    sortable: true,
    accessor: (row) => row.prazo,
    cell: (row) => row.prazoTexto,
    width: 140,
  },
  {
    key: 'saida',
    header: 'Saída',
    accessor: (row) => row.saidaTexto,
    cell: (row) => row.saidaTexto,
    width: 120,
  },
  {
    key: 'dias',
    header: 'Dias',
    width: 80,
  },
  {
    key: 'equipe',
    header: 'Equipe',
    width: 90,
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    width: 200,
    cell: (row) => (
      <span className="flex flex-col items-start gap-1">
        <Badge variant={selo(row.status)}>{row.status}</Badge>
        {row.motivo ? (
          <span className="text-xs text-muted-foreground">{row.motivo}</span>
        ) : null}
        {row.leituraTexto ? (
          <span className="text-xs text-muted-foreground">
            Lida em {row.leituraTexto}
          </span>
        ) : null}
      </span>
    ),
  },
  {
    key: 'acao',
    header: 'Decisão',
    sortable: false,
    resizable: false,
    width: 240,
    cell: (row) => (row.pendente ? <Decisao id={row.id} /> : '—'),
  },
]

export function ListaRecebidas({ linhas }: { linhas: LinhaGestor[] }) {
  return (
    <DataTable
      columns={COLUNAS}
      data={linhas}
      searchPlaceholder="Buscar nas solicitações"
      pageSize={8}
    />
  )
}
