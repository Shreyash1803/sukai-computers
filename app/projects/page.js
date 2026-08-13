'use client'
import { SiteShell, PageHeader, Projects, Stats, Testimonials, CTA } from '@/components/site'

export default function ProjectsPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Featured Projects" title="Delivered Across India" subtitle="Signature installations that showcase our engineering excellence and government-grade execution." image="https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" />
      <Projects />
      <Stats />
      <Testimonials />
      <CTA />
    </SiteShell>
  )
}
