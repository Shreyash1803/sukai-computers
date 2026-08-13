import { getCaseStudy, CASE_STUDIES_DATA } from '@/lib/case-studies-data'

export async function generateStaticParams() {
  return CASE_STUDIES_DATA.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const c = getCaseStudy(slug)
  if (!c) return { title: 'Case Study — SUKAI' }
  return {
    title: `${c.title} — SUKAI Case Study`,
    description: c.subtitle,
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: { title: c.title, description: c.subtitle, images: [c.hero] }
  }
}

export default function Layout({ children }) { return children }
