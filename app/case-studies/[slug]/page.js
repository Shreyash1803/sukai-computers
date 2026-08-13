'use client'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { SiteShell, CTA } from '@/components/site'
import { Breadcrumb } from '@/components/breadcrumb'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getCaseStudy, CASE_STUDIES_DATA } from '@/lib/case-studies-data'
import { Clock, ArrowRight, CheckCircle2, TrendingUp, Wrench, Sparkles, Target } from 'lucide-react'

export default function CaseStudyDetailPage() {
  const params = useParams()
  const cs = getCaseStudy(params.slug)
  if (!cs) return <SiteShell><div className="min-h-screen flex items-center justify-center pt-32 pb-20"><div className="text-center"><h1 className="text-3xl font-bold text-[#0B1F3A] mb-3">Case study not found</h1><Link href="/case-studies" className="text-[#009DFF] font-semibold">Back to case studies →</Link></div></div></SiteShell>
  const related = CASE_STUDIES_DATA.filter(c => c.slug !== cs.slug).slice(0, 2)

  return (
    <SiteShell>
      <section className="relative pt-24 md:pt-28 overflow-hidden" style={{ background: '#0B1F3A' }}>
        <Breadcrumb items={[{ label: 'Case Studies', href: '/case-studies' }, { label: cs.title }]} />
        <div className="container mx-auto px-6 pt-4 pb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-5">
              <Badge className="bg-white/10 border border-white/20 text-white hover:bg-white/15">{cs.industry}</Badge>
              <Badge className="bg-white/10 border border-white/20 text-white hover:bg-white/15"><Clock className="w-3 h-3 mr-1" />{cs.duration}</Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05] mb-4">{cs.title}</h1>
            <p className="text-xl text-[#7DD3FC] leading-relaxed max-w-3xl">{cs.subtitle}</p>
          </motion.div>
        </div>
        <div className="container mx-auto px-6 pb-10">
          <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl"><img src={cs.hero} alt={cs.title} className="w-full h-full object-cover" /></div>
        </div>
      </section>

      {/* Impact stats */}
      <section className="py-14 bg-[#F8F9FA] border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cs.impact.map((imp, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#0B1F3A] mb-2">{imp.k}</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{imp.v}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6 max-w-6xl">
          <Card className="p-8 border-slate-200 bg-white"><div className="text-xs font-bold uppercase tracking-widest text-red-500 mb-3">The Problem</div><h3 className="text-xl font-bold text-[#0B1F3A] mb-4">What the client faced</h3><p className="text-slate-600 leading-relaxed">{cs.problem}</p></Card>
          <Card className="p-8 border-slate-200 bg-white"><div className="text-xs font-bold uppercase tracking-widest text-[#009DFF] mb-3">Our Solution</div><h3 className="text-xl font-bold text-[#0B1F3A] mb-4">How SUKAI delivered</h3><p className="text-slate-600 leading-relaxed">{cs.solution}</p></Card>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-[#0B1F3A] text-white">
        <div className="container mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10 border border-[#009DFF]/30"><Sparkles className="w-3 h-3" />Technologies Deployed</div>
          <h3 className="text-3xl font-bold mb-6">Enterprise-grade stack</h3>
          <div className="flex flex-wrap gap-2">{cs.technologies.map((t, i) => <div key={i} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium">{t}</div>)}</div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Wrench className="w-3 h-3" />Delivery Process</div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A]">Installation & rollout</h2>
          </div>
          <div className="space-y-3">
            {cs.process.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Card className="p-5 border-slate-200 hover:border-[#009DFF]/40 transition-colors flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-black text-white text-sm shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{String(i + 1).padStart(2, '0')}</div>
                  <div><div className="font-bold text-[#0B1F3A] mb-1">{p.t}</div><div className="text-sm text-slate-600 leading-relaxed">{p.d}</div></div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Target className="w-3 h-3" />Key Achievements</div>
            <h2 className="text-3xl font-bold text-[#0B1F3A]">What we accomplished</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {cs.achievements.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-[#009DFF] flex-shrink-0 mt-0.5" />
                <span className="font-semibold text-[#0B1F3A]">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <Card className="p-8 border-slate-200 bg-gradient-to-br from-[#0B1F3A] to-[#123E72] text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#7DD3FC] bg-white/10"><TrendingUp className="w-3 h-3" />Lessons Learned</div>
            <h3 className="text-2xl font-bold mb-4">What we learned</h3>
            <p className="text-slate-200 leading-relaxed text-lg">{cs.lessons}</p>
          </Card>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6">More case studies</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {related.map(r => (
              <Link key={r.slug} href={`/case-studies/${r.slug}`}>
                <Card className="overflow-hidden border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg transition-all group">
                  <div className="grid md:grid-cols-2">
                    <div className="aspect-video md:aspect-square overflow-hidden"><img src={r.hero} alt={r.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
                    <div className="p-5">
                      <Badge className="bg-[#009DFF]/10 text-[#009DFF] hover:bg-[#009DFF]/10 mb-2">{r.industry}</Badge>
                      <div className="font-bold text-[#0B1F3A] group-hover:text-[#009DFF] transition-colors mb-2">{r.title}</div>
                      <div className="text-sm text-slate-600 line-clamp-2 mb-3">{r.subtitle}</div>
                      <div className="text-[#009DFF] text-sm font-semibold flex items-center gap-1">Read case study<ArrowRight className="w-3.5 h-3.5" /></div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </SiteShell>
  )
}
