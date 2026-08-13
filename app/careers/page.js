'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { SiteShell, PageHeader } from '@/components/site'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Briefcase, MapPin, Clock, ArrowRight, Users, Rocket, Award, Heart } from 'lucide-react'

const OPENINGS = [
  { role: 'Senior CCTV & Surveillance Engineer', location: 'Pune, Maharashtra', type: 'Full-time', exp: '5+ years', dept: 'Engineering' },
  { role: 'Network Infrastructure Specialist', location: 'Pan India', type: 'Full-time', exp: '4+ years', dept: 'Engineering' },
  { role: 'Government Tender Executive', location: 'Pune, Maharashtra', type: 'Full-time', exp: '3+ years', dept: 'Business' },
  { role: 'Project Manager – Enterprise Deployments', location: 'Pune / Mumbai', type: 'Full-time', exp: '6+ years', dept: 'Projects' },
  { role: 'Field Installation Engineer', location: 'Multiple Cities', type: 'Full-time', exp: '2+ years', dept: 'Engineering' },
  { role: 'Business Development Manager', location: 'Pan India', type: 'Full-time', exp: '5+ years', dept: 'Sales' },
]

const PERKS = [
  { icon: Award, t: 'Growth-First Culture', d: 'Certifications, training and career pathways with leading OEMs.' },
  { icon: Heart, t: 'Health & Wellness', d: 'Comprehensive medical insurance for you and your family.' },
  { icon: Rocket, t: 'Meaningful Impact', d: 'Build infrastructure that powers governments, hospitals & industries.' },
  { icon: Users, t: 'Team of Experts', d: 'Work alongside seasoned engineers and government specialists.' },
]

export default function CareersPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', resume: '', message: '' })
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { toast.error('Please provide your name and email.'); return }
    setLoading(true)
    try {
      const r = await fetch('/api/careers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, source: 'careers_page', service: form.role || 'General Application' }) })
      const d = await r.json()
      if (r.ok) { toast.success(d.message || 'Application received. Our team will reach out soon.'); setForm({ name: '', email: '', phone: '', role: '', resume: '', message: '' }) }
      else toast.error(d.error || 'Something went wrong.')
    } catch { toast.error('Network error. Please try again.') }
    setLoading(false)
  }
  return (
    <SiteShell>
      <PageHeader eyebrow="Careers" title="Build Your Career at SUKAI" subtitle="Join a mission-driven team engineering India's next-generation technology infrastructure. Grow with certified experts, work on landmark projects, and shape the future of smart security." image="https://images.unsplash.com/photo-1535448674466-81707cbfe0f7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWNobm9sb2d5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85" />
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {PERKS.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card className="p-6 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                    <p.icon className="w-5 h-5 text-[#009DFF]" />
                  </div>
                  <div className="font-bold text-[#0B1F3A] mb-2">{p.t}</div>
                  <div className="text-sm text-slate-600 leading-relaxed">{p.d}</div>
                </Card>
              </motion.div>
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F3A] tracking-tight mb-8">Open Positions</h2>
          <div className="space-y-3 mb-16">
            {OPENINGS.map((j, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card className="p-5 md:p-6 border-slate-200 hover:border-[#009DFF]/50 hover:shadow-lg transition-all">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2"><Badge className="bg-[#009DFF]/10 text-[#009DFF] hover:bg-[#009DFF]/10">{j.dept}</Badge></div>
                      <div className="font-bold text-lg text-[#0B1F3A] mb-2">{j.role}</div>
                      <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{j.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{j.type}</span>
                        <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{j.exp}</span>
                      </div>
                    </div>
                    <Button onClick={() => setForm({ ...form, role: j.role })} className="rounded-full font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>Apply Now<ArrowRight className="w-4 h-4 ml-1.5" /></Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="p-6 md:p-10 border-slate-200 shadow-xl">
              <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2">Apply Now</h3>
              <p className="text-sm text-slate-500 mb-6">Send us your details and resume link — we'll reach out to shortlisted candidates.</p>
              <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
                <div><Label className="text-xs uppercase tracking-wider font-semibold">Full Name *</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1.5" /></div>
                <div><Label className="text-xs uppercase tracking-wider font-semibold">Email *</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1.5" /></div>
                <div><Label className="text-xs uppercase tracking-wider font-semibold">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1.5" /></div>
                <div><Label className="text-xs uppercase tracking-wider font-semibold">Applying For</Label><Input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="mt-1.5" placeholder="e.g. CCTV Engineer" /></div>
                <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Resume URL (Google Drive / LinkedIn)</Label><Input value={form.resume} onChange={e => setForm({ ...form, resume: e.target.value })} className="mt-1.5" placeholder="https://..." /></div>
                <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Cover Note</Label><Textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1.5" placeholder="Tell us about your experience..." /></div>
                <div className="md:col-span-2"><Button disabled={loading} type="submit" size="lg" className="w-full rounded-xl font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{loading ? 'Submitting...' : 'Submit Application'}</Button></div>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
