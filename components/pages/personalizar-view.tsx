'use client'

import { CoresView } from '@/components/pages/cores-view'
import { PresetSettings } from '@/components/pages/preset-panel'
import { PageHeader } from '@/components/showcase'

export function PersonalizarView() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <PageHeader
        title="Personalizar"
        description="Ajuste paleta, aparência e todas as configurações de preset do sistema."
      />
      <CoresView />
      <PresetSettings />
    </div>
  )
}
