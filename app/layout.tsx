import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hugo Herrera Coach | Link de acceso rápido',
  description: 'Coach en Ventas y Creador de Estrategias Comerciales. Accede a todos los recursos y enlaces de Hugo Herrera en un solo lugar.',
  keywords: 'hugo herrera, coach, ventas, estrategias comerciales, cerrador experto, líder experto',
  authors: [{ name: 'Hugo Herrera Coach' }],
  creator: 'Hugo Herrera Coach',
  publisher: 'Hugo Herrera Coach',
  robots: 'index, follow',
  openGraph: {
    title: 'Hugo Herrera Coach | Link de acceso rápido',
    description: 'Coach en Ventas y Creador de Estrategias Comerciales',
    url: 'https://hugo-herrera-coach.vercel.app',
    siteName: 'Hugo Herrera Coach',
    images: [
      {
        url: '/hugo-400x400.jpg',
        width: 400,
        height: 400,
        alt: 'Hugo Herrera Coach',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hugo Herrera Coach | Link de acceso rápido',
    description: 'Coach en Ventas y Creador de Estrategias Comerciales',
    creator: '@hugoherreracoach',
    images: ['/hugo-400x400.jpg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0a0a',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-inter antialiased">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
