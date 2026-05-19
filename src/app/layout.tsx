import type { Metadata } from 'next'
import { Syne, DM_Mono, Inter } from 'next/font/google'
import './globals.css'

const syne = Syne({ subsets: ['latin'], variable: '--font-display', weight: ['400','500','600','700','800'] })
const dmMono = DM_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['300','400','500'] })
const inter = Inter({ subsets: ['latin'], variable: '--font-body', weight: ['300','400','500'] })

export const metadata: Metadata = {
  title: 'Manav Bhuta — ML Engineer & AI Researcher',
  description: '3rd-year Computer Engineering student at NMIMS with 3 published ML/AI papers (IEEE WCSC 2026, DACS 2025, OTCON 5.0). Researcher in LLM evaluation, RL-based systems, and predictive ML pipelines.',
  keywords: ['Manav Bhuta', 'ML Engineer', 'AI Researcher', 'NMIMS', 'LangChain', 'RAG', 'Machine Learning'],
  openGraph: {
    title: 'Manav Bhuta — ML Engineer & AI Researcher',
    description: 'Building intelligent systems. 3 published papers. NMIMS Mumbai.',
    type: 'website',
    url: process.env.NEXT_PUBLIC_SITE_URL,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmMono.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
