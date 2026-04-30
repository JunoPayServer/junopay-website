import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import ThemeProvider from './components/ThemeProvider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'JunoPay — Self-Hosted Payment Processing for Juno Cash',
  description:
    'JunoPay is a self-hosted, non-custodial payment processor for Juno Cash. Accept JUNO payments with 0% fees, full privacy, and complete control.',
  keywords: [
    'Juno Cash',
    'JUNO',
    'payment processor',
    'self-hosted',
    'non-custodial',
    'crypto payments',
    'open source',
  ],
  openGraph: {
    title: 'JunoPay — Self-Hosted Payment Processing for Juno Cash',
    description: 'Accept Juno Cash payments with 0% fees, no third parties, and complete financial sovereignty.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||'light';document.documentElement.classList.toggle('dark',t==='dark');})();`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
