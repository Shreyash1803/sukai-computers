'use client'
import { SiteShell, PageHeader, Government, Stats, WhyChoose, PanIndia, CTA } from '@/components/site'

export default function GovernmentPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Government Solutions" title="Government Certified & Trusted Technology Partner" subtitle="End-to-end government tender execution — procurement, documentation, supply, installation, commissioning, compliance and long-term maintenance." image="https://images.unsplash.com/photo-1564412892439-3a67b48bbebe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85" />
      <Government />
      <PanIndia />
      <Stats />
      <WhyChoose />
      <CTA />
    </SiteShell>
  )
}
