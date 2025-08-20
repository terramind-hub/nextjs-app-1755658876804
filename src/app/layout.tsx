import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import WatchlistProvider from '@/components/WatchlistProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Netflix Clone - Stream Movies & TV Shows',
  description: 'Watch unlimited movies and TV shows on your favorite devices. Stream anywhere, anytime.',
  keywords: 'streaming, movies, tv shows, entertainment, netflix clone',
  authors: [{ name: 'Netflix Clone' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#000000',
  openGraph: {
    title: 'Netflix Clone - Stream Movies & TV Shows',
    description: 'Watch unlimited movies and TV shows on your favorite devices.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Netflix Clone - Stream Movies & TV Shows',
    description: 'Watch unlimited movies and TV shows on your favorite devices.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <WatchlistProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
        </WatchlistProvider>
      </body>
    </html>
  )
}