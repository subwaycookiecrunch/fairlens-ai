import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FairLens AI | Unbiased AI Decision',
  description: 'Ensuring Fairness and Detecting Bias in Automated Decisions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="animated-bg" />
        <main className="min-h-screen p-8 md:p-16 max-w-7xl mx-auto flex flex-col items-center">
          {children}
        </main>
      </body>
    </html>
  )
}
