import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Industrial Production Dashboard',
  description: 'Plant production monitoring and analytics dashboard',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`} style={{ backgroundColor: '#0d1117', color: '#e6edf3' }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
