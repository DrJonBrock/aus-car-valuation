import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AusCarValuation - Australian Car Values',
  description: 'Get instant estimated market values for Australian used cars. Compare recent sales and make informed buying/selling decisions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}
