import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Providers } from '@/components/providers'
import { fontVariables } from '@/lib/fonts'
import { loadPreset } from '@/lib/preset-store'
import './globals.css'

export const metadata: Metadata = {
  title: 'Solicitação de Férias',
  description: 'Acesso de colaborador, gestor e DP para pedidos de férias.',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1117' },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Lê o preset salvo no banco (retorna null enquanto DATABASE_URL não existir).
  const initialPreset = await loadPreset()

  return (
    <html
      lang="pt-BR"
      data-palette="emerald"
      className={`${fontVariables} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <Providers initialPreset={initialPreset}>
          {children}
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
