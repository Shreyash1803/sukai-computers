import { getService, SERVICES_DATA } from '@/lib/services-data'

export async function generateStaticParams() {
  return SERVICES_DATA.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return { title: 'Service — SUKAI' }
  return {
    title: `${s.name} — SUKAI`,
    description: s.overview,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} — SUKAI`, description: s.tagline, images: [s.hero] }
  }
}

export default function Layout({ children }) { return children }
