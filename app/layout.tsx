import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Life Stages - Daily Spiritual Reflection',
  description: 'Daily wisdom from world traditions. We are not all that different.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
