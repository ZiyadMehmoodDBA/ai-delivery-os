import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@ai-delivery/design-system/tokens.css'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Delivery OS',
  description: 'Your Software Delivery Platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
