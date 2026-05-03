import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Startup Metrics Health Checker — Weekly digest for SaaS founders',
  description: 'Connects to your analytics and Stripe, sends a weekly digest highlighting concerning metric trends before they become critical.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6b535aa1-23fe-4590-9c9f-22528f0d42d6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
