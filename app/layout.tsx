import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _notoSansJP = Noto_Sans_JP({ subsets: ['latin'], variable: '--font-noto-sans-jp' })
const _montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', weight: ['400', '700'] })

export const metadata: Metadata = {
  title: 'SHIFT CAREER | IT特化転職エージェント',
  description: 'IT業界に特化した転職エージェント。書類添削から年収交渉まで完全無料でサポート。',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#FF9800',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className={`${_notoSansJP.variable} ${_montserrat.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
