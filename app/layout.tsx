import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MRX HealthTech | Connected TB Patient Monitoring',
  description: 'MRX HealthTech combines point-of-care biomarker monitoring with connected digital workflows for longitudinal TB patient monitoring.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/logo-nav.png',
        type: 'image/png',
      },
    ],
    apple: '/logo-nav.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
