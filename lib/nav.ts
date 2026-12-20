import type { IconName } from '@/lib/icon-set'

export type NavItem = {
  label: string
  href: string
  icon: IconName
  description?: string
}

export type NavSection = {
  /** Título da seção (ex.: "Menu principal"). Omita para itens sem cabeçalho. */
  title?: string
  items: NavItem[]
}

// Menu do produto. Componentes, Cores, Gráficos e CRUD demo ficam fora.
// Itens das telas S01–S11 entram na fase que construir cada uma.
export const NAV_SECTIONS: NavSection[] = []

export const NAV_GESTOR: NavSection[] = [
  {
    title: 'Férias',
    items: [
      {
        label: 'Avisos',
        href: '/avisos',
        icon: 'notification',
      },
      {
        label: 'Solicitações recebidas',
        href: '/recebidas',
        icon: 'files',
      },
      {
        label: 'Painel',
        href: '/painel',
        icon: 'dashboard',
      },
    ],
  },
]

export const NAV_DP: NavSection[] = [
  {
    title: 'Férias',
    items: [
      {
        label: 'Avisos',
        href: '/avisos-dp',
        icon: 'notification',
      },
      {
        label: 'Processos',
        href: '/processos',
        icon: 'dashboard',
      },
    ],
  },
]

export const NAV_COLABORADOR: NavSection[] = [
  {
    title: 'Férias',
    items: [
      {
        label: 'Solicitar férias',
        href: '/solicitar',
        icon: 'document',
      },
      {
        label: 'Minhas solicitações',
        href: '/minhas-solicitacoes',
        icon: 'files',
      },
    ],
  },
]

/** Lista achatada de todos os itens (útil para estado ativo e buscas). */
export const NAV_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((s) => s.items)
