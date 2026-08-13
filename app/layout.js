import './globals.css'
import { Providers } from './providers'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://sukai.example.com'),
  title: {
    default: 'SUKAI — Government Certified Pan-India Technology Infrastructure Company',
    template: '%s | SUKAI'
  },
  description: 'SUKAI is a Government Certified, Pan-India technology infrastructure company delivering enterprise CCTV surveillance, IT infrastructure, networking, LED displays, hardware procurement, and government tender execution across India.',
  keywords: [
    'Government Tender Company India',
    'Government Certified Technology Company',
    'Pan India IT Infrastructure Services',
    'CCTV Installation Company',
    'Enterprise Security Solutions',
    'LED Display Installation',
    'Hardware Supplier India',
    'Enterprise Networking Solutions',
    'Digital Infrastructure Company',
    'SUKAI'
  ],
  authors: [{ name: 'SUKAI' }],
  openGraph: {
    title: 'SUKAI — Building India\u2019s Future Through Smart Technology Infrastructure',
    description: 'Government Certified, Pan-India technology infrastructure company. Enterprise CCTV, IT, Networking, LED, Hardware & Government Tenders.',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: 'SUKAI',
    type: 'website',
    locale: 'en_IN'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SUKAI — Smart Technology Infrastructure',
    description: 'Government Certified, Pan-India technology infrastructure company.'
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' }
}

export const viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SUKAI',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    logo: `${process.env.NEXT_PUBLIC_BASE_URL || ''}/logo.png`,
    email: 'sukaicomputers@gmail.com',
    telephone: '+91-9822754358',
    description: 'Government Certified, Pan-India technology infrastructure company.',
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    sameAs: []
  }
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%230B1F3A'/%3E%3Ctext x='50' y='68' font-size='58' font-family='Arial' font-weight='900' text-anchor='middle' fill='%23009DFF'%3ES%3C/text%3E%3C/svg%3E" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
