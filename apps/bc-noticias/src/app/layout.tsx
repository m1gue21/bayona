import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'BC Noticias - Noticias de Manizales y Caldas',
  description: 'Plataforma de noticias con inteligencia artificial. Tu fuente de información en Manizales.',
  keywords: ['noticias', 'manizales', 'caldas', 'colombia', 'local'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
