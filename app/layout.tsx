import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Saira, Source_Sans_3 } from 'next/font/google'
import { SITE } from '@/lib/site'
import './globals.css'

const saira = Saira({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-saira' })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Peyfa Maquinarias | Maquinaria agrícola en Monte Cristo y Arroyito, Córdoba',
    template: '%s | Peyfa Maquinarias',
  },
  description:
    'Concesionaria familiar de maquinaria agrícola, neumáticos, carros y cabezales en Monte Cristo y Arroyito, Córdoba. Asesoramiento, venta y servicio técnico. Envíos a todo el país. Pedí tu cotización.',
  keywords: [
    'maquinaria agrícola Córdoba',
    'maquinaria agrícola Monte Cristo',
    'maquinaria agrícola Arroyito',
    'neumáticos agrícolas',
    'carros tolva',
    'cabezales',
    'Apache',
    'Pirelli agro',
    'Lonking',
    'Tatu Marchesan',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE.name,
    title: 'Peyfa Maquinarias | También somos productores',
    description: 'Maquinaria agrícola con la cercanía de una empresa familiar. Pedí tu cotización.',
    images: [{ url: '/images/hero.png', width: 1200, height: 800, alt: 'Tractor trabajando en un campo de Córdoba' }],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1a30',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" className={`${saira.variable} ${sourceSans.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
