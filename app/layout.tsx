import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Luvio Studio | Premium Web Design & Development',
  description: 'AI-Powered Web Development Studio. Premium web design and development for businesses that refuse to be invisible online. Delivered in 10 days. Fixed pricing.',
  keywords: ['web design', 'web development', 'Next.js', 'agency', 'Spain', 'Murcia'],
  authors: [{ name: 'Luvio Studio' }],
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#050505]">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
