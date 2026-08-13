'use client'
import { useEffect } from 'react'
import { Download, Printer, ArrowLeft, CheckCircle2, Landmark, Globe2, ShieldCheck, Award, Trophy, Building2, Camera, Server, Network, Cpu, MonitorSmartphone, AirVent, PhoneCall, Mail, MapPin, Clock } from 'lucide-react'
import Link from 'next/link'

export default function CompanyProfilePage() {
  useEffect(() => { document.title = 'SUKAI — Company Profile' }, [])
  const download = () => window.print()
  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <style jsx global>{`
        @page { size: A4; margin: 14mm; }
        @media print {
          .no-print { display: none !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .print-page { break-after: page; }
        }
      `}</style>
      <div className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 print:hidden">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold text-sm text-slate-600 hover:text-[#009DFF]"><ArrowLeft className="w-4 h-4" />Back to site</Link>
          <button onClick={download} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}><Download className="w-4 h-4" />Download PDF</button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8 md:p-14">
        {/* Cover */}
        <div className="print-page pb-16">
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center font-black text-white text-2xl shadow-lg" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>S</div>
              <div><div className="text-3xl font-black tracking-tight">SUKAI</div><div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Smart Infrastructure</div></div>
            </div>
            <div className="text-right text-xs text-slate-400">Company Profile • 2026</div>
          </div>
          <div className="mb-14">
            <div className="text-xs uppercase tracking-[0.3em] text-[#009DFF] font-bold mb-4">Government Certified • Pan India</div>
            <h1 className="text-5xl md:text-6xl font-black leading-[1.05] mb-6">Building India&apos;s Future Through Smart Technology Infrastructure</h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">SUKAI is a Government Certified, Pan-India technology infrastructure company delivering enterprise-grade surveillance, IT, networking, LED display, and hardware solutions to governments and enterprises — with a vision to expand globally.</p>
          </div>
          <div className="grid grid-cols-3 gap-4 py-8 border-y-2 border-slate-100">
            {[{ v: '500+', l: 'Projects Delivered' },{ v: '100+', l: 'Government Projects' },{ v: '1000+', l: 'Installations' },{ v: '50+', l: 'Enterprise Clients' },{ v: '20+', l: 'Technology Partners' },{ v: '10+', l: 'Years of Excellence' }].map((s, i) => (
              <div key={i}><div className="text-3xl font-black">{s.v}</div><div className="text-xs text-slate-500 uppercase tracking-widest">{s.l}</div></div>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="print-page pb-16">
          <h2 className="text-3xl font-black mb-8 pb-3 border-b-4 border-[#009DFF] inline-block">Vision, Mission & Values</h2>
          <div className="space-y-6">
            <div><div className="text-[10px] uppercase tracking-widest text-[#009DFF] font-bold mb-2">Our Vision</div><p className="text-lg leading-relaxed">To be a globally recognized smart security and infrastructure leader from India, empowering governments and enterprises with world-class technology solutions.</p></div>
            <div><div className="text-[10px] uppercase tracking-widest text-[#009DFF] font-bold mb-2">Our Mission</div><p className="text-lg leading-relaxed">Empower governments and enterprises with reliable, secure, and future-ready technology infrastructure engineered for uptime, compliance, and long-term partnership.</p></div>
            <div><div className="text-[10px] uppercase tracking-widest text-[#009DFF] font-bold mb-2">Core Values</div>
              <div className="grid md:grid-cols-2 gap-3 mt-3">{['Government-Grade Compliance','Engineering Excellence','Transparent Partnership','Long-term Commitment'].map((v,i)=>(<div key={i} className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#009DFF]" /><span className="font-semibold">{v}</span></div>))}</div>
            </div>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-3">
            {[{ icon: Landmark, t: 'Government Certified' },{ icon: Globe2, t: 'Pan India Operations' },{ icon: ShieldCheck, t: 'Enterprise Security' },{ icon: Award, t: 'ISO Grade Quality' }].map((c, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><c.icon className="w-4 h-4 text-[#009DFF]" /></div>
                <span className="font-bold">{c.t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="print-page pb-16">
          <h2 className="text-3xl font-black mb-8 pb-3 border-b-4 border-[#009DFF] inline-block">Core Services</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[{ i: Camera, t: 'CCTV Surveillance Solutions', d: 'IP, AI, thermal, PTZ, ANPR cameras with video analytics, control rooms and remote monitoring.' },
              { i: Landmark, t: 'Government Tender Solutions', d: 'End-to-end tender execution — documentation, supply, install, commissioning and AMC.' },
              { i: Server, t: 'IT Infrastructure', d: 'Servers, storage, cloud, UPS, data centers and endpoint computing.' },
              { i: Network, t: 'Enterprise Networking', d: 'LAN, WAN, fiber, Wi-Fi 6, structured cabling and network security.' },
              { i: Cpu, t: 'Hardware Supply', d: 'Authorized supplier for Dell, HP, Lenovo, Acer, Canon, Epson and more.' },
              { i: MonitorSmartphone, t: 'LED Display Solutions', d: 'Indoor / outdoor LED video walls, digital signage and CMS.' },
              { i: AirVent, t: 'Air Conditioning Solutions', d: 'Commercial and industrial cooling with AMC coverage.' }].map((s, i) => (
              <div key={i} className="p-5 border border-slate-200 rounded-2xl bg-white">
                <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><s.i className="w-4 h-4 text-[#009DFF]" /></div><div className="font-bold">{s.t}</div></div>
                <div className="text-sm text-slate-600 leading-relaxed">{s.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="print-page pb-16">
          <h2 className="text-3xl font-black mb-6 pb-3 border-b-4 border-[#009DFF] inline-block">Products & Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['Computers','Laptops','Printers','Servers','Storage','Networking Equipment','Security Systems','LED Displays','Enterprise Hardware','UPS & Power','Accessories','Digital Signage'].map((c, i) => (
              <div key={i} className="px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 font-semibold text-sm">{c}</div>
            ))}
          </div>
          <h3 className="text-2xl font-black mt-10 mb-4">Technology Partners</h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
            {['Acer','Brother','Dell','HP','Lenovo','Canon','Epson','Cisco','Hikvision','Bosch','Honeywell','Samsung','LG','TP-Link','D-Link','CP Plus','APC','Seagate','WD','Zebronics'].map((b, i) => (
              <div key={i} className="px-3 py-3 border border-slate-200 rounded-xl bg-white text-center text-sm font-bold">{b}</div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="print-page pb-16">
          <h2 className="text-3xl font-black mb-8 pb-3 border-b-4 border-[#009DFF] inline-block">Major Projects</h2>
          <div className="space-y-3">
            {[{ t: 'Balewadi Stadium CCTV Surveillance', l: 'Pune, Maharashtra', d: '200+ cameras, government-grade rollout with AI analytics and central control.' },
              { t: 'Government Office Surveillance', l: 'Multiple States', d: 'Multi-state tender execution with unified architecture across 25+ offices.' },
              { t: 'Corporate Office Infrastructure', l: 'Pan India', d: 'Zero-downtime enterprise network rollout across 5 cities.' },
              { t: 'Hospital Security Systems', l: 'Maharashtra', d: 'Critical-care wing surveillance with privacy-first design.' },
              { t: 'Educational Institution Security', l: 'Pune & Mumbai', d: 'Campus-wide surveillance and access control across universities.' },
              { t: 'Restaurant LED Display Chain', l: 'Multi-city', d: '30+ outlet digital signage rollout with centralized CMS.' }].map((p, i) => (
              <div key={i} className="flex items-start gap-4 p-4 border border-slate-200 rounded-2xl bg-white">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}><Trophy className="w-4 h-4 text-white" /></div>
                <div><div className="font-bold mb-1">{p.t}</div><div className="text-xs text-slate-500 mb-1">{p.l}</div><div className="text-sm text-slate-600">{p.d}</div></div>
              </div>
            ))}
          </div>
          <h3 className="text-2xl font-black mt-10 mb-4">Industries Served</h3>
          <div className="flex flex-wrap gap-2">
            {['Government','Healthcare','Education','Retail','Restaurants','Hotels','Corporate','Factories','Warehouses','Sports','Transportation','Public Sector'].map((v, i) => (
              <div key={i} className="px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold">{v}</div>
            ))}
          </div>
        </div>

        {/* Future Vision + Contact */}
        <div className="pb-8">
          <h2 className="text-3xl font-black mb-6 pb-3 border-b-4 border-[#009DFF] inline-block">Future Vision</h2>
          <p className="text-lg leading-relaxed mb-8">SUKAI is preparing for international expansion — taking India&apos;s engineering excellence to global markets. Our roadmap includes new business verticals, deeper AI-driven surveillance capabilities, and a growing presence across South Asia, the Middle East and beyond.</p>
          <div className="p-8 rounded-3xl text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
            <div className="text-xs uppercase tracking-widest text-[#7DD3FC] font-bold mb-3">Get in Touch</div>
            <h3 className="text-2xl font-bold mb-6">Ready to build your next infrastructure project?</h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#009DFF]" />+91 98227 54358</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#009DFF]" />sukaicomputers@gmail.com</div>
              <div className="flex items-start gap-2 md:col-span-2"><MapPin className="w-4 h-4 text-[#009DFF] mt-0.5" /><span>Konark Udyog, 19/B, opp Sndt College, off Karve Road, Pandurang Colony, Erandwane, Pune 411038</span></div>
              <div className="flex items-center gap-2 md:col-span-2"><Clock className="w-4 h-4 text-[#009DFF]" />Mon–Sat • 9:30 AM – 7:00 PM • Pan India Operations</div>
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-slate-400">© 2026 SUKAI — Government Certified Technology Infrastructure Partner • Pan India</div>
        </div>
      </div>
    </div>
  )
}
