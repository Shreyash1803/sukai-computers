'use client'
import { SiteShell, PageHeader, Industries, Testimonials, CTA } from '@/components/site'

export default function IndustriesPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Industries Served" title="Trusted Across Every Sector" subtitle="From government agencies and hospitals to industry leaders — SUKAI delivers vertical-specific technology solutions." image="https://images.unsplash.com/photo-1496939217462-7d42e9a74f0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85" />
      <Industries />
      <Testimonials />
      <CTA />
    </SiteShell>
  )
}
