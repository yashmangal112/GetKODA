import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { kodaContent } from '@/content/koda'
import KodaLoader from '@/components/KodaLoader'
import ListeningCursor from '@/components/ListeningCursor'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const spaceGrotesk = localFont({
  src: './fonts/SpaceGrotesk-Variable.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-space-grotesk',
  adjustFontFallback: false,
  fallback: [],
  preload: true,
})

export const metadata: Metadata = {
  title: kodaContent.seo.title,
  description: kodaContent.seo.description,
  openGraph: {
    title: kodaContent.seo.title,
    description: kodaContent.seo.description,
    type: 'website',
    images: [{ url: kodaContent.seo.ogImage, alt: 'KODA AI Meeting Device' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: kodaContent.seo.title,
    description: kodaContent.seo.description,
    images: [kodaContent.seo.ogImage],
  },
  icons: {
    icon: '/assets/favicon.png',
    shortcut: '/assets/favicon.png',
    apple: '/assets/favicon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#0B0B0D] font-sans text-[#F5F3F1] antialiased">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-[100] rounded-full bg-koda-primary px-4 py-2 text-sm font-semibold text-koda-on-primary shadow-koda-md"
        >
          Skip to main content
        </a>
        <KodaLoader />
        <SmoothScrollProvider>
          <ListeningCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
