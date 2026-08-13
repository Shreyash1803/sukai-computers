'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { SiteShell, PageHeader, CTA } from '@/components/site'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CASE_STUDIES_DATA } from '@/lib/case-studies-data'
import { Clock, ArrowRight, TrendingUp } from 'lucide-react'

export default function CaseStudiesPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Case Studies" title="Proven Delivery, Measurable Impact" subtitle="Deep-dive stories from real deployments — the problems we solved, the technology we deployed, and the outcomes our clients achieved." image="https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" />
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES_DATA.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link href={`/case-studies/${c.slug}`}>
                  <Card className="group h-full overflow-hidden border-slate-200 hover:border-[#009DFF]/40 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={c.hero} alt={c.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 40%,rgba(11,31,58,0.75))' }} />
                      <div className="absolute top-4 left-4"><Badge className="bg-white/95 text-[#0B1F3A] hover:bg-white">{c.industry}</Badge></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-white font-bold text-lg leading-tight">{c.title}</div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{c.subtitle}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-slate-500"><Clock className="w-3.5 h-3.5" />{c.duration}</span>
                        <span className="flex items-center gap-1 text-[#009DFF] font-semibold group-hover:gap-2 transition-all">Read case study<ArrowRight className="w-3.5 h-3.5" /></span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100">
                        {c.impact.slice(0, 4).map((imp, k) => (
                          <div key={k}>
                            <div className="text-lg font-black text-[#0B1F3A]">{imp.k}</div>
                            <div className="text-[10px] text-slate-500 uppercase tracking-wider">{imp.v}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </SiteShell>
  )
}
