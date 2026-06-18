import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MC Hariel — Neo Química Arena | 4 de Julho',
  description: 'MC Hariel se apresenta na Neo Química Arena em São Paulo. Sábado, 4 de julho, a partir das 18h. O funk que nasceu na Zona Norte chega ao maior palco.',
  openGraph: {
    title: 'MC Hariel — Neo Química Arena | 4 de Julho',
    description: 'Show histórico. SOMD.RR na Neo Química Arena. Sábado, 4 de julho, 18h, São Paulo.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
