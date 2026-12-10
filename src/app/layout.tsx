import type { Metadata, Viewport } from 'next'
import { inter, playfairDisplay, bebasNeue } from '@/fonts'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Providers from '@/components/providers/Providers'
import Analytics from '@/components/ui/Analytics'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'MusaafirCo — Curated Group Trips & Treks across India',
    template: '%s | MusaafirCo',
  },
  description:
    'Discover curated group trips, treks, weekend getaways, and budget-friendly outdoor experiences across India. Affordable, safe, community-first travel.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1A2421',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sand text-forest">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-sunset focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
