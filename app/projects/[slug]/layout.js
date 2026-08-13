import { getProject, PROJECTS_DATA } from '@/lib/projects-data'

export async function generateStaticParams() {
  return PROJECTS_DATA.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return { title: 'Project — SUKAI' }
  return {
    title: `${p.title} — SUKAI`,
    description: p.overview,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.overview, images: [p.hero] }
  }
}

export default function Layout({ children }) { return children }
