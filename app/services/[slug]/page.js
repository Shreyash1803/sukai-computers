'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteShell, useQuote, CTA, FAQSection } from '@/components/site'
import { Breadcrumb } from '@/components/breadcrumb'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { getService, SERVICES_DATA } from '@/lib/services-data'
import { Camera, Landmark, Server, Network, Cpu, MonitorSmartphone, AirVent, CheckCircle2, ArrowRight, Sparkles, Target, Award, Users, ChevronRight, Wrench, ShieldCheck, Zap, PhoneCall, Mail } from 'lucide-react'

const ICONS = { Camera, Landmark, Server, Network, Cpu, MonitorSmartphone, AirVent }

function InlineQuoteForm({ service }) {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { toast.error('Please provide name and email.'); return }
    setLoading(true)
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, service, source: `service_${service}` }) })
      const d = await r.json()
      if (r.ok) { toast.success(d.message); setForm({ name: '', company: '', email: '', phone: '', message: '' }) }
      else toast.error(d.error || 'Failed')
    } catch { toast.error('Network error.') }
    setLoading(false)
  }
  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div><Label className="text-xs uppercase tracking-wider font-semibold">Name *</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1.5" /></div>
        <div><Label className="text-xs uppercase tracking-wider font-semibold">Company</Label><Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="mt-1.5" /></div>
        <div><Label className="text-xs uppercase tracking-wider font-semibold">Email *</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1.5" /></div>
        <div><Label className="text-xs uppercase tracking-wider font-semibold">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1.5" /></div>
      </div>
      <div><Label className="text-xs uppercase tracking-wider font-semibold">Requirement</Label><Textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1.5" placeholder={`Tell us about your ${service} requirement...`} /></div>
      <Button disabled={loading} type="submit" size="lg" className="rounded-xl font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{loading ? 'Sending...' : 'Request a Quote'}<ArrowRight className="w-4 h-4 ml-2" /></Button>
    </form>
  )
}

export default function ServiceDetailPage() {
  const params = useParams()
  const service = getService(params.slug)
  if (!service) return <SiteShell><div className="min-h-screen flex items-center justify-center pt-32 pb-20"><div className="text-center"><h1 className="text-3xl font-bold text-[#0B1F3A] mb-3">Service not found</h1><Link href="/services" className="text-[#009DFF] font-semibold">Back to services →</Link></div></div></SiteShell>
  const Icon = ICONS[service.icon] || Camera
  const related = SERVICES_DATA.filter(s => s.slug !== service.slug).slice(0, 3)

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: `url(${service.hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(11,31,58,0.6),rgba(11,31,58,0.92))' }} />
        <Breadcrumb items={[{ label: 'Services', href: '/services' }, { label: service.name }]} />
        <div className="container mx-auto px-6 relative pt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-widest uppercase mb-5 backdrop-blur-md"><Icon className="w-3.5 h-3.5 text-[#009DFF]" />{service.tag}</div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05] mb-4">{service.name}</h1>
            <p className="text-xl text-[#7DD3FC] font-semibold mb-4">{service.tagline}</p>
            <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-8">{service.overview}</p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' })} className="rounded-full h-12 px-7 font-semibold shadow-xl shadow-[#009DFF]/40" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>Request a Quote<ArrowRight className="w-4 h-4 ml-2" /></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 font-semibold bg-white/5 backdrop-blur-md text-white border-white/30 hover:bg-white/10 hover:text-white"><a href="tel:+919822754358"><PhoneCall className="w-4 h-4 mr-2" />Talk to Expert</a></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Sparkles className="w-3 h-3" />Capabilities</div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-8">What we deliver</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><CheckCircle2 className="w-4 h-4 text-[#009DFF]" /></div>
                    <span className="font-semibold text-[#0B1F3A] text-sm pt-1">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside>
              <Card className="p-6 border-slate-200 bg-gradient-to-br from-slate-50 to-white sticky top-24">
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">Quick Enquiry</h3>
                <p className="text-sm text-slate-500 mb-4">Get a tailored quote in 24 hours.</p>
                <div className="space-y-2 mb-4 text-sm">
                  <a href="tel:+919822754358" className="flex items-center gap-2 text-[#0B1F3A] hover:text-[#009DFF] font-semibold"><PhoneCall className="w-4 h-4 text-[#009DFF]" />+91 98227 54358</a>
                  <a href="mailto:sukaicomputers@gmail.com" className="flex items-center gap-2 text-[#0B1F3A] hover:text-[#009DFF] font-semibold"><Mail className="w-4 h-4 text-[#009DFF]" />sukaicomputers@gmail.com</a>
                </div>
                <Button onClick={() => document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' })} className="w-full rounded-full font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>Get in Touch<ArrowRight className="w-4 h-4 ml-2" /></Button>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Award className="w-3 h-3" />Business Impact</div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight">Benefits</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Card className="p-5 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg transition-all">
                  <ShieldCheck className="w-6 h-6 text-[#009DFF] mb-3" />
                  <div className="font-semibold text-[#0B1F3A]">{b}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Wrench className="w-3 h-3" />Our Process</div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight">Engineered execution, step by step</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.process.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Card className="p-6 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg transition-all relative">
                  <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center font-black text-white text-sm shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{String(i + 1).padStart(2, '0')}</div>
                  <div className="font-bold text-[#0B1F3A] mb-2 mt-2">{p.t}</div>
                  <div className="text-sm text-slate-600 leading-relaxed">{p.d}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + Tech */}
      <section className="py-20 bg-[#0B1F3A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10 border border-[#009DFF]/30"><Users className="w-3 h-3" />Industries Served</div>
              <h3 className="text-3xl font-bold mb-6">Trusted across sectors</h3>
              <div className="flex flex-wrap gap-2">
                {service.industries.map((i, k) => (<Badge key={k} className="bg-white/10 border border-white/20 text-white hover:bg-white/15 font-medium px-3 py-1.5">{i}</Badge>))}
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10 border border-[#009DFF]/30"><Zap className="w-3 h-3" />Technologies</div>
              <h3 className="text-3xl font-bold mb-6">Enterprise-grade stack</h3>
              <div className="flex flex-wrap gap-2">
                {service.tech.map((t, k) => (<div key={k} className="px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-sm font-medium">{t}</div>))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose SUKAI */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10"><Target className="w-3 h-3" />Why SUKAI</div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight">Why choose SUKAI for {service.name.toLowerCase()}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[{ t: 'Government Certified', d: 'Compliant execution for public-sector projects.' },
              { t: 'Pan-India Delivery', d: 'Nationwide installation and technical support.' },
              { t: 'OEM Partnerships', d: 'Direct authorized dealer for top global brands.' },
              { t: 'AMC & Support', d: 'Long-term maintenance with SLA compliance.' }].map((w, i) => (
              <Card key={i} className="p-5 border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><CheckCircle2 className="w-4 h-4 text-[#009DFF]" /></div>
                <div className="font-bold text-[#0B1F3A] mb-2">{w.t}</div>
                <div className="text-sm text-slate-600 leading-relaxed">{w.d}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight text-center mb-3">Frequently Asked Questions</h2>
          <p className="text-center text-slate-600 mb-10">Answers about our {service.name.toLowerCase()} service.</p>
          <div className="space-y-3">
            {service.faqs.map((f, i) => (
              <details key={i} className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#009DFF]/40 transition-colors cursor-pointer">
                <summary className="font-semibold text-[#0B1F3A] flex items-center justify-between">{f.q}<ChevronRight className="w-5 h-5 text-[#009DFF] group-open:rotate-90 transition-transform" /></summary>
                <div className="mt-3 text-slate-600 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Inquire form */}
      <section id="inquire" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-3">Request a Quote for {service.name}</h2>
            <p className="text-slate-600">Share your requirement — our engineering team responds within 24 hours.</p>
          </div>
          <Card className="p-6 md:p-10 border-slate-200 shadow-xl">
            <InlineQuoteForm service={service.name} />
          </Card>
        </div>
      </section>

      {/* Related services */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6">Explore related services</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {related.map((r, i) => {
              const RI = ICONS[r.icon] || Camera
              return (
                <Link key={i} href={`/services/${r.slug}`}>
                  <Card className="p-5 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-lg transition-all group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><RI className="w-4 h-4 text-[#009DFF]" /></div>
                      <Badge className="bg-[#009DFF]/10 text-[#009DFF] hover:bg-[#009DFF]/10">{r.tag}</Badge>
                    </div>
                    <div className="font-bold text-[#0B1F3A] group-hover:text-[#009DFF] transition-colors mb-2">{r.name}</div>
                    <div className="text-sm text-slate-500 flex items-center gap-1">Explore<ArrowRight className="w-3.5 h-3.5" /></div>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
