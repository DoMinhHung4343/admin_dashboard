import { Analytics } from '@vercel/analytics/next'
import { Geist_Mono } from 'next/font/google'
import { Outfit } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Do Minh Hung — Software Engineer',
  description: 'Portfolio of Do Minh Hung, a software engineer focused on backend architecture, platform engineering, and thoughtful product systems.',
  generator: 'v0.app',
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#0a0d0f' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" className="bg-background"><body className={`${outfit.variable} ${geistMono.variable} antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
