'use client'
import { SiteShell, Hero, About, Services, Stats, Products, Brands, Projects, Government, PanIndia, Industries, WhyChoose, Awards, AMCSection, Downloads, Testimonials, FAQSection, Contact, CTA, LoadingScreen } from '@/components/site'

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <SiteShell>
        <Hero />
        <About />
        <Services />
        <Stats />
        <Products />
        <Brands />
        <Projects />
        <Government />
        <PanIndia />
        <Awards />
        <AMCSection />
        <Industries />
        <WhyChoose />
        <Testimonials />
        <Downloads />
        <FAQSection />
        <CTA />
        <Contact />
      </SiteShell>
    </>
  )
}
