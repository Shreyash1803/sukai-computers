'use client'
import { SiteShell, PageHeader, About, Stats, WhyChoose, Testimonials, CTA } from '@/components/site'

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="About SUKAI" title="India's Trusted Technology Infrastructure Partner" subtitle="A decade of engineering excellence delivering government-grade surveillance, IT infrastructure, networking, and enterprise solutions across India — with a vision to expand globally." image="https://images.unsplash.com/photo-1490351267196-b7a67e26e41b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85" />
      <About />
      <Stats />
      <WhyChoose />
      <Testimonials />
      <CTA />
    </SiteShell>
  )
}
