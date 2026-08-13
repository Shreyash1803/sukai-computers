'use client'
import { SiteShell, PageHeader, Contact } from '@/components/site'

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Get in Touch" title="Let's Build Your Infrastructure" subtitle="Talk to our experts about your government tender, enterprise deployment, or infrastructure requirement. Our team responds within 24 hours." image="https://images.unsplash.com/photo-1643633927981-8c50f1746dde?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjB0ZWNobm9sb2d5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85" />
      <Contact />
    </SiteShell>
  )
}
