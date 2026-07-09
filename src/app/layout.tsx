import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SecureKit — Data Transformation & Security Platform',
  description: 'Transform, encrypt & analyze data without writing code. The team-friendly alternative to CyberChef.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
