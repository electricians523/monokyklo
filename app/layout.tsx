import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Μονόκυκλο | Circus · Dance · Yoga',
  description: 'Σχολή τσίρκο, χορού και γιόγκα στη Θεσσαλονίκη. Μαθήματα για παιδιά και ενήλικες στην Ανάληψη.',
  keywords: ['τσίρκο', 'χορός', 'γιόγκα', 'Θεσσαλονίκη', 'Μονόκυκλο', 'circus', 'dance', 'yoga'],
  openGraph: {
    title: 'Μονόκυκλο | Circus · Dance · Yoga',
    description: 'Σχολή τσίρκο, χορού και γιόγκα στη Θεσσαλονίκη.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="el">
      <body>{children}</body>
    </html>
  )
}
