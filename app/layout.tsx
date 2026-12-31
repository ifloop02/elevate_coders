import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/nav/Footer'

export const metadata: Metadata = {
  title: 'Elevate Coders — Winter 2027 Coding Program for Ages 7–12',
  description:
    '8-week Thursday coding program for children ages 7–12. Core Game Builders (5:30 PM) & Pro Game Studio (6:30 PM) starting January 28, 2027.',
  keywords: [
    'kids coding camp',
    'winter coding program',
    'learn to code for kids',
    'Scratch programming',
    'game mechanics for kids',
    'girls coding camp',
    'STEM camp',
    'children tech education',
  ],
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Elevate Coders — Where Young Coders Build the Future',
    description:
      '8-week Thursday Winter coding program for ages 7–12. Co-Ed & All-Girls tracks. Core Game Builders to Pro Game Studio.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
