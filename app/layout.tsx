import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "JR's Grooming Lounge - Celebrity Barber in Oakland, CA",
  description: 'Professional celebrity barber services in Oakland, California. Known for cutting hair for rappers like Mistah FAB and 3rd world lil blood. Book your appointment today.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

