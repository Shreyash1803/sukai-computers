'use client'
import { SiteShell, PageHeader, Products, Brands, CTA } from '@/components/site'

export default function ProductsPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Our Products" title="Premium Enterprise Hardware" subtitle="Authorized supplier of tier-1 enterprise technology across security, computing, networking and digital display solutions." image="https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" />
      <Products />
      <Brands />
      <CTA />
    </SiteShell>
  )
}
