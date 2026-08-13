'use client'
import { SiteShell, PageHeader, Services, Government, CTA, FAQSection } from '@/components/site'

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Our Services" title="Enterprise Technology Solutions" subtitle="Comprehensive infrastructure and security services engineered for government agencies, enterprises and industry leaders across India." image="https://images.pexels.com/photos/17489153/pexels-photo-17489153.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" />
      <Services />
      <Government />
      <FAQSection />
      <CTA />
    </SiteShell>
  )
}
