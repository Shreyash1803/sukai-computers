'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { SiteShell, CTA } from '@/components/site'
import { Breadcrumb } from '@/components/breadcrumb'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getProject, PROJECTS_DATA } from '@/lib/projects-data'
import { MapPin, Calendar, Building2, Radar, CheckCircle2, ArrowRight, X, PhoneCall, ChevronRight, TrendingUp, ShieldCheck, Sparkles } from 'lucide-react'

export default function ProjectDetailPage() {
  const params = useParams()
  const project = getProject(params.slug)
  const [lightbox, setLightbox] = useState(null)
  if (!project) return <SiteShell><div className="min-h-screen flex items-center justify-center pt-32 pb-20"><div className="text-center"><h1 className="text-3xl font-bold text-[#0B1F3A] mb-3">Project not found</h1><Link href="/projects" className="text-[#009DFF] font-semibold">Back to projects →</Link></div></div></SiteShell>
  const related = PROJECTS_DATA.filter(p => p.slug !== project.slug).slice(0, 3)
  const gallery = project.gallery?.length ? project.gallery : [project.hero]

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative pt-24 md:pt-28 overflow-hidden" style={{ background: '#0B1F3A' }}>
        <Breadcrumb items={[{ label: 'Projects', href: '/projects' }, { label: project.title }]} />
        <div className="container mx-auto px-6 pt-4 pb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <Badge className="bg-emerald-500 hover:bg-emerald-500">{project.status}</Badge>
              <Badge className="bg-white/10 border border-white/20 text-white hover:bg-white/15">{project.industry}</Badge>
              {project.date && <Badge className="bg-white/10 border border-white/20 text-white hover:bg-white/15">{project.date}</Badge>}
              {project.scale && <Badge className="bg-white/10 border border-white/20 text-white hover:bg-white/15">{project.scale}</Badge>}
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05] mb-5">{project.title}</h1>
            <div className="flex items-center gap-2 text-[#7DD3FC] text-sm mb-6"><MapPin className="w-4 h-4" />{project.location}</div>
            <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-8">{project.overview}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
              {project.results.map((r, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
                  <div className="text-3xl font-black text-white">{r.k}</div>
                  <div className="text-xs text-slate-400 mt-1">{r.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="container mx-auto px-6 pb-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
            <img src={project.hero} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Scope & Tech */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Sparkles className="w-3 h-3" />Scope of Work</div>
              <h2 className="text-3xl font-bold text-[#0B1F3A] mb-6">Complete delivery</h2>
              <div className="space-y-3">
                {project.scope.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-[#009DFF] flex-shrink-0 mt-0.5" />
                    <span className="font-semibold text-[#0B1F3A] text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Radar className="w-3 h-3" />Technology Stack</div>
              <h2 className="text-3xl font-bold text-[#0B1F3A] mb-6">Enterprise-grade technology</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t, i) => <div key={i} className="px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-sm font-medium">{t}</div>)}
              </div>
              <Card className="p-5 border-slate-200 bg-gradient-to-br from-slate-50 to-white">
                <div className="flex items-center gap-2 mb-2 text-sm text-slate-500"><Building2 className="w-4 h-4 text-[#009DFF]" />Industry</div>
                <div className="font-bold text-[#0B1F3A] mb-4">{project.industry}</div>
                <div className="flex items-center gap-2 mb-2 text-sm text-slate-500"><MapPin className="w-4 h-4 text-[#009DFF]" />Location</div>
                <div className="font-bold text-[#0B1F3A] mb-4">{project.location}</div>
                <div className="flex items-center gap-2 mb-2 text-sm text-slate-500"><Calendar className="w-4 h-4 text-[#009DFF]" />Delivered</div>
                <div className="font-bold text-[#0B1F3A]">{project.date}</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges + Solution */}
      {(project.challenges || project.solution) && (
        <section className="py-20 bg-[#F8F9FA]">
          <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6 max-w-6xl">
            {project.challenges && <Card className="p-8 border-slate-200 bg-white"><div className="text-xs font-bold uppercase tracking-widest text-red-500 mb-3">The Challenge</div><h3 className="text-xl font-bold text-[#0B1F3A] mb-4">What we faced</h3><p className="text-slate-600 leading-relaxed">{project.challenges}</p></Card>}
            {project.solution && <Card className="p-8 border-slate-200 bg-white"><div className="text-xs font-bold uppercase tracking-widest text-[#009DFF] mb-3">Our Solution</div><h3 className="text-xl font-bold text-[#0B1F3A] mb-4">How SUKAI delivered</h3><p className="text-slate-600 leading-relaxed">{project.solution}</p></Card>}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Sparkles className="w-3 h-3" />Project Gallery</div>
              <h2 className="text-3xl font-bold text-[#0B1F3A]">Visual walkthrough</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <button key={i} onClick={() => setLightbox(img)} className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 group">
                  <img src={img} alt={`${project.title} - ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </button>
              ))}
            </div>
          </div>
          {lightbox && (
            <div className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
              <button className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white"><X className="w-5 h-5" /></button>
              <img src={lightbox} alt="" className="max-w-[92vw] max-h-[88vh] object-contain rounded-xl" />
            </div>
          )}
        </section>
      )}

      {/* Related */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6">Related projects</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {related.map((r, i) => (
              <Link key={i} href={`/projects/${r.slug}`}>
                <Card className="overflow-hidden h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg hover:-translate-y-1 transition-all group">
                  <div className="aspect-[4/3] overflow-hidden"><img src={r.hero} alt={r.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
                  <div className="p-5">
                    <Badge className="bg-[#009DFF]/10 text-[#009DFF] hover:bg-[#009DFF]/10 mb-2">{r.industry}</Badge>
                    <div className="font-bold text-[#0B1F3A] group-hover:text-[#009DFF] transition-colors mb-1">{r.title}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{r.location}</div>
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
