'use client'
import { useEffect } from 'react'
import { Download, ArrowLeft, CheckCircle2, Camera, Landmark, Server, Network, Cpu, MonitorSmartphone, AirVent, PhoneCall, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function BrochurePage() {
  useEffect(() => { document.title = 'SUKAI — Corporate Brochure' }, [])
  const download = () => window.print()
  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <style jsx global>{`
        @page { size: A4; margin: 12mm; }
        @media print { .no-print { display: none !important; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } .brochure-page { break-after: page; } }
      `}</style>
      <div className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 print:hidden">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold text-sm text-slate-600 hover:text-[#009DFF]"><ArrowLeft className="w-4 h-4" />Back to site</Link>
          <button onClick={download} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}><Download className="w-4 h-4" />Download PDF</button>
        </div>
      </div>
      <div className="max-w-4xl mx-auto p-8 md:p-12">
        {/* Cover */}
        <div className="brochure-page pb-14 rounded-3xl p-10 text-white mb-10" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
          <div className="flex items-center gap-3 mb-14">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>S</div>
            <div><div className="text-2xl font-black tracking-tight">SUKAI</div><div className="text-[10px] uppercase tracking-widest text-[#7DD3FC] font-semibold">Smart Infrastructure</div></div>
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-[#7DD3FC] font-bold mb-4">Government Certified • Pan India</div>
          <h1 className="text-5xl font-black leading-[1.05] mb-6">Enterprise Technology<br />Infrastructure Partner</h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-xl">Government-certified engineering excellence for CCTV surveillance, IT, networking, LED and hardware — delivered across India.</p>
          <div className="grid grid-cols-3 gap-3 mt-10">
            {[{ v: '500+', l: 'Projects' },{ v: '100+', l: 'Government' },{ v: 'Pan India', l: 'Operations' }].map((s, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10"><div className="text-2xl font-black">{s.v}</div><div className="text-[10px] uppercase tracking-widest text-[#7DD3FC]">{s.l}</div></div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="brochure-page pb-14">
          <h2 className="text-3xl font-black mb-2">What we do</h2>
          <p className="text-slate-500 mb-8">Comprehensive infrastructure services for governments and enterprises.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[{ i: Camera, t: 'CCTV Surveillance', f: ['IP & AI Cameras','ANPR / PTZ / Thermal','Control Rooms','Video Analytics'] },
              { i: Landmark, t: 'Government Tenders', f: ['Documentation','Compliance','Supply & Install','Long-term AMC'] },
              { i: Server, t: 'IT Infrastructure', f: ['Servers & Storage','Data Centers','Cloud & UPS','Enterprise IT'] },
              { i: Network, t: 'Networking', f: ['LAN / WAN / Fiber','Wi-Fi 6 / 6E','Structured Cabling','Network Security'] },
              { i: Cpu, t: 'Hardware Supply', f: ['Desktops & Laptops','Printers & Scanners','Storage & Accessories','Bulk / Tender Supply'] },
              { i: MonitorSmartphone, t: 'LED Displays', f: ['Indoor / Outdoor LED','Digital Signage','Video Walls','CMS Integration'] }].map((s, i) => (
              <div key={i} className="p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3 mb-3"><div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><s.i className="w-4 h-4 text-[#009DFF]" /></div><div className="font-bold">{s.t}</div></div>
                <div className="grid grid-cols-2 gap-2">{s.f.map((f, k) => (<div key={k} className="flex items-center gap-1.5 text-xs text-slate-600"><CheckCircle2 className="w-3 h-3 text-[#009DFF]" />{f}</div>))}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Brands + Contact */}
        <div>
          <h2 className="text-3xl font-black mb-3">Authorized brand partners</h2>
          <p className="text-slate-500 mb-6">Direct authorized dealer for leading global technology brands.</p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mb-10">
            {['Dell','HP','Lenovo','Cisco','Hikvision','Bosch','Honeywell','Samsung','LG','TP-Link','D-Link','CP Plus','APC','Canon','Epson'].map((b, i) => (
              <div key={i} className="px-3 py-3 border border-slate-200 rounded-xl bg-slate-50 text-center text-sm font-bold">{b}</div>
            ))}
          </div>
          <div className="p-8 rounded-3xl text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
            <div className="text-xs uppercase tracking-widest text-[#7DD3FC] font-bold mb-3">Get in touch</div>
            <h3 className="text-2xl font-bold mb-6">Ready to partner with SUKAI?</h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#009DFF]" />+91 98227 54358</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#009DFF]" />sukaicomputers@gmail.com</div>
              <div className="flex items-start gap-2 md:col-span-2"><MapPin className="w-4 h-4 text-[#009DFF] mt-0.5" /><span>Konark Udyog, 19/B, opp Sndt College, off Karve Road, Pandurang Colony, Erandwane, Pune 411038</span></div>
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-slate-400">© 2026 SUKAI. All rights reserved.</div>
        </div>
      </div>
    </div>
  )
}
