import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight:   '400',
  subsets:  ['latin'],
  variable: '--font-bebas',
  display:  'swap',
})

const dmSans = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-dm-sans',
  display:  'swap',
})

export const metadata: Metadata = {
  title:       'Carlos Lessa — Personal Trainer',
  description: 'Protocolos de treino e nutrição criados para resultados reais. E-books, planos personalizados e acompanhamento 100% digital.',
  keywords:    ['personal trainer', 'treino', 'hipertrofia', 'e-book', 'plano de treino'],
  openGraph: {
    title:       'Carlos Lessa — Personal Trainer',
    description: 'Transforme seu corpo com os protocolos do Carlos Lessa.',
    type:        'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="bg-brand-black text-white font-body antialiased">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
