import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { AuthProvider } from '@/components/providers/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FinCPI - Cost Performance Index Platform',
  description: 'Professional financial indices platform focused on performance and cost efficiency analysis',
  keywords: ['finance', 'indices', 'CPI', 'cost performance', 'analytics', 'markets'],
  authors: [{ name: 'FinCPI' }],
  openGraph: {
    title: 'FinCPI - Cost Performance Index Platform',
    description: 'Professional financial indices platform focused on performance and cost efficiency analysis',
    type: 'website',
    locale: 'en_US',
    siteName: 'FinCPI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinCPI - Cost Performance Index Platform',
    description: 'Professional financial indices platform focused on performance and cost efficiency analysis',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning prevents hydration mismatches from browser extensions
    // that inject attributes (e.g., data-arp, data-new-gr-c-s-check-loaded) into <html>
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
