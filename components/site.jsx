'use client'
import { useState, useEffect, useRef, createContext, useContext } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useScroll, useTransform, useInView, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { toast, Toaster } from 'sonner'
import {
  ShieldCheck, Cpu, Network, MonitorSmartphone, Server, Wifi, AirVent,
  Camera, Building2, GraduationCap, HeartPulse, Store, UtensilsCrossed,
  Hotel, Factory, Truck, Trophy, Landmark, Phone, Mail, MapPin, Clock,
  ArrowRight, ChevronRight, Menu, X, Award, Users, Rocket, CheckCircle2,
  MessageCircle, PhoneCall, ArrowUp, Sparkles, Zap, Globe2, Target, Eye,
  Gem, Handshake, Wrench, Headphones, PackageCheck, Radar, Layers,
  LineChart, Star, Quote, Play, ChevronDown, Download, FileText
} from 'lucide-react'

// ============================ DATA ============================
export const IMG = {
  hero1: 'https://images.pexels.com/photos/17489153/pexels-photo-17489153.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  hero2: 'https://images.unsplash.com/photo-1589935447067-5531094415d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxDQ1RWJTIwc3VydmVpbGxhbmNlfGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
  cctv1: 'https://images.unsplash.com/photo-1609234153285-78b715b9dfd7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxDQ1RWJTIwc3VydmVpbGxhbmNlfGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
  cctv2: 'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  network1: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  network2: 'https://images.pexels.com/photos/5087172/pexels-photo-5087172.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  dc: 'https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  led1: 'https://images.unsplash.com/photo-1638591752977-44dfbc05d6a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxMRUQlMjBkaXNwbGF5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
  led2: 'https://images.unsplash.com/photo-1545164415-0fae860defbd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxMRUQlMjBkaXNwbGF5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
  city1: 'https://images.unsplash.com/photo-1496939217462-7d42e9a74f0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85',
  city2: 'https://images.unsplash.com/photo-1490351267196-b7a67e26e41b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85',
  city3: 'https://images.unsplash.com/photo-1564412892439-3a67b48bbebe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85',
  corp1: 'https://images.unsplash.com/photo-1643633927981-8c50f1746dde?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjB0ZWNobm9sb2d5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
  corp2: 'https://images.unsplash.com/photo-1535448674466-81707cbfe0f7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWNobm9sb2d5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85',
}

export const NAV = [
  { label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' }, { label: 'Projects', href: '/projects' }, { label: 'Case Studies', href: '/case-studies' },
  { label: 'Government', href: '/government' }, { label: 'Contact', href: '/contact' }
]

// ============================ QUOTE CONTEXT ============================
export const QuoteContext = createContext({ open: false, setOpen: () => {} })
export const useQuote = () => useContext(QuoteContext)

export const SERVICES = [
  { icon: Camera, slug: 'cctv-surveillance', title: 'CCTV Surveillance Solutions', img: IMG.cctv1, tag: 'Security',
    desc: 'Enterprise-grade CCTV, IP, AI, thermal, PTZ and ANPR camera systems with video analytics and 24/7 remote monitoring.',
    features: ['IP & AI Cameras', 'Thermal & PTZ', 'ANPR Systems', 'Video Analytics', 'Control Rooms', 'AMC & Maintenance'] },
  { icon: Landmark, slug: 'government-tenders', title: 'Government Tender Solutions', img: IMG.city1, tag: 'Government',
    desc: 'End-to-end government procurement expertise from documentation and supply to installation, commissioning and compliance.',
    features: ['Tender Participation', 'Documentation', 'Supply & Install', 'Commissioning', 'Compliance', 'Long-term AMC'] },
  { icon: Server, slug: 'it-infrastructure', title: 'IT Infrastructure', img: IMG.dc, tag: 'Infrastructure',
    desc: 'Computers, servers, storage, networking, cloud, UPS and complete enterprise data center infrastructure.',
    features: ['Servers & Storage', 'Cloud Services', 'Networking', 'UPS Solutions', 'Data Centers', 'Enterprise IT'] },
  { icon: Cpu, slug: 'hardware-supply', title: 'Hardware Supply', img: IMG.corp1, tag: 'Supply',
    desc: 'Authorized dealer of leading global brands for desktops, laptops, printers, scanners, and enterprise accessories.',
    features: ['Desktops & Laptops', 'Printers & Scanners', 'Storage Devices', 'Networking Gear', 'Accessories', 'Bulk Supply'] },
  { icon: MonitorSmartphone, slug: 'led-display-solutions', title: 'LED Display Solutions', img: IMG.led1, tag: 'Display',
    desc: 'Indoor and outdoor LED displays, digital signage, and video walls for retail, restaurants, and conferences.',
    features: ['Indoor / Outdoor LED', 'Digital Signage', 'Video Walls', 'Retail Displays', 'Conference Rooms', 'Config & Maintain'] },
  { icon: AirVent, slug: 'air-conditioning', title: 'Air Conditioning Solutions', img: IMG.corp2, tag: 'Climate',
    desc: 'Commercial and industrial AC installation and maintenance for offices, factories, and public infrastructure.',
    features: ['Commercial AC', 'Industrial Cooling', 'Office Installation', 'AMC Services', 'Maintenance', 'Retrofits'] },
  { icon: Network, slug: 'networking', title: 'Enterprise Networking', img: IMG.network1, tag: 'Networking',
    desc: 'LAN, WAN, fiber, wireless, server rooms, and structured cabling engineered for uptime and enterprise security.',
    features: ['LAN / WAN', 'Fiber Installation', 'Wireless Networks', 'Server Rooms', 'Structured Cabling', 'Network Security'] },
]

export const BRANDS = ['Acer','Brother','Dell','HP','Lenovo','Canon','Epson','Cisco','Hikvision','Bosch','Honeywell','Samsung','LG','TP-Link','D-Link','CP Plus','APC','Seagate','Western Digital','Zebronics']

export const PRODUCTS = [
  { cat: 'Security Systems', name: 'AI IP Dome Camera 8MP', img: IMG.cctv1, price: 'Enterprise' },
  { cat: 'Security Systems', name: 'PTZ Thermal Camera 4K', img: IMG.cctv2, price: 'Enterprise' },
  { cat: 'Servers', name: 'Rack Server R750xs', img: IMG.dc, price: 'Enterprise' },
  { cat: 'Networking Equipment', name: '48-Port PoE+ Switch', img: IMG.network1, price: 'Enterprise' },
  { cat: 'Networking Equipment', name: 'Enterprise Wi-Fi 6 AP', img: IMG.network2, price: 'Enterprise' },
  { cat: 'LED Displays', name: 'P3 Indoor Video Wall', img: IMG.led1, price: 'Custom' },
  { cat: 'LED Displays', name: 'Outdoor P6 LED Screen', img: IMG.led2, price: 'Custom' },
  { cat: 'Laptops', name: 'Enterprise ThinkPad Series', img: IMG.corp1, price: 'Bulk' },
  { cat: 'Computers', name: 'OptiPlex Business Desktop', img: IMG.corp2, price: 'Bulk' },
  { cat: 'Storage Devices', name: 'Enterprise NAS Storage', img: IMG.dc, price: 'Enterprise' },
  { cat: 'Enterprise Hardware', name: 'UPS 10KVA Online', img: IMG.network2, price: 'Enterprise' },
  { cat: 'Printers', name: 'Multi-Function Laser Printer', img: IMG.corp1, price: 'Bulk' },
]
export const PRODUCT_CATS = ['All','Computers','Laptops','Printers','Servers','Networking Equipment','Security Systems','LED Displays','Storage Devices','Enterprise Hardware']

export const PROJECTS = [
  { slug: 'balewadi-stadium-cctv', title: 'Balewadi Stadium CCTV Surveillance', location: 'Pune, Maharashtra', img: IMG.cctv2, industry: 'Sports Infrastructure', tech: 'AI Cameras, PTZ, Video Analytics', status: 'Delivered', desc: 'Large-scale surveillance deployment across sports complex with 200+ cameras and centralized control room.' },
  { slug: 'government-office-surveillance', title: 'Government Office Surveillance', location: 'Multiple States', img: IMG.city2, industry: 'Government', tech: 'IP Cameras, ANPR, Control Room', status: 'Delivered', desc: 'End-to-end security infrastructure for state government offices with tender-compliant execution.' },
  { slug: 'educational-institution-security', title: 'Educational Institution Security', location: 'Pune & Mumbai', img: IMG.city1, industry: 'Education', tech: 'IP Surveillance, Access Control', status: 'Delivered', desc: 'Campus-wide surveillance and access control for universities and colleges.' },
  { slug: 'corporate-office-infrastructure', title: 'Corporate Office Infrastructure', location: 'Pan India', img: IMG.corp2, industry: 'Corporate', tech: 'Networking, Servers, Structured Cabling', status: 'Delivered', desc: 'Complete IT infrastructure rollout for enterprise offices including data center and networking.' },
  { slug: 'restaurant-led-display-chain', title: 'Restaurant LED Display Chain', location: 'Multi-city Rollout', img: IMG.led1, industry: 'Restaurants', tech: 'Digital Signage, LED Video Walls', status: 'Delivered', desc: 'Multi-outlet digital menu and signage deployment for a national restaurant chain.' },
  { slug: 'hospital-security-systems', title: 'Hospital Security Systems', location: 'Maharashtra', img: IMG.corp1, industry: 'Healthcare', tech: 'IP CCTV, Thermal, Analytics', status: 'Delivered', desc: 'Critical-care wing surveillance and perimeter security for multi-specialty hospitals.' },
  { slug: 'industrial-surveillance', title: 'Industrial Surveillance', location: 'MIDC Zones', img: IMG.dc, industry: 'Industrial', tech: 'PTZ, Thermal, ANPR', status: 'Delivered', desc: 'Perimeter monitoring, gate ANPR and heat-map thermal for manufacturing facilities.' },
  { slug: 'retail-security-systems', title: 'Retail Security Systems', location: 'National Retail Chain', img: IMG.city3, industry: 'Retail', tech: 'AI Analytics, POS Integration', status: 'Delivered', desc: 'Loss-prevention analytics and centralized monitoring across retail outlets.' },
]

export const INDUSTRIES = [
  { icon: Landmark, name: 'Government' }, { icon: HeartPulse, name: 'Healthcare' }, { icon: GraduationCap, name: 'Education' },
  { icon: Store, name: 'Retail' }, { icon: UtensilsCrossed, name: 'Restaurants' }, { icon: Hotel, name: 'Hotels' },
  { icon: Building2, name: 'Corporate Offices' }, { icon: Factory, name: 'Factories' }, { icon: PackageCheck, name: 'Warehouses' },
  { icon: Building2, name: 'Residential' }, { icon: Trophy, name: 'Sports Infrastructure' }, { icon: Truck, name: 'Transportation' },
  { icon: ShieldCheck, name: 'Public Sector' }
]

export const WHY_CHOOSE = [
  { icon: Users, t: 'Experienced Engineers', d: 'Certified project engineers with pan-India deployment experience.' },
  { icon: Landmark, t: 'Government Expertise', d: 'Proven track record in executing government tenders end-to-end.' },
  { icon: Award, t: 'Certified Installations', d: 'OEM-certified installation and configuration standards.' },
  { icon: Layers, t: 'End-to-End Solutions', d: 'Consultation, procurement, install, commissioning, and AMC.' },
  { icon: Target, t: 'Competitive Pricing', d: 'Direct OEM partnerships enable transparent enterprise pricing.' },
  { icon: PackageCheck, t: 'Authorized Dealer', d: 'Authorized channel partner for leading global technology brands.' },
  { icon: Headphones, t: 'Excellent Support', d: 'Dedicated account management and 24/7 technical support.' },
  { icon: Wrench, t: 'AMC Services', d: 'Comprehensive annual maintenance contracts with SLAs.' },
  { icon: Zap, t: 'Fast Delivery', d: 'Nationwide logistics with rapid deployment capabilities.' },
  { icon: CheckCircle2, t: 'Quality Assurance', d: 'ISO-grade quality standards on every project we deliver.' },
  { icon: Rocket, t: 'Future Ready', d: 'AI-driven surveillance and next-gen infrastructure design.' }
]

export const STATS = [
  { v: '500+', l: 'Projects Delivered' }, { v: '100+', l: 'Government Projects' },
  { v: '1000+', l: 'Successful Installations' }, { v: '50+', l: 'Enterprise Clients' },
  { v: '20+', l: 'Technology Partners' }, { v: '10+', l: 'Years of Excellence' }
]

export const TESTIMONIALS = [
  { name: 'Rajesh Kulkarni', role: 'Director of IT, Public Sector Undertaking', text: 'SUKAI executed our surveillance tender with exemplary compliance and professionalism. Their engineering team is second to none.', rating: 5 },
  { name: 'Anita Deshmukh', role: 'CIO, Multi-Specialty Hospital', text: 'From IP cameras to control-room integration, SUKAI delivered on time and continues to support us with outstanding AMC service.', rating: 5 },
  { name: 'Vikram Rao', role: 'Facilities Head, Corporate Office', text: 'Structured cabling, networking and server room installation \u2014 the SUKAI team is meticulous, transparent, and highly responsive.', rating: 5 },
  { name: 'Suresh Patil', role: 'Principal, Educational Institution', text: 'A trusted partner for our campus-wide security and IT infrastructure. Highly recommended for government-grade projects.', rating: 5 },
]

export const FAQ = [
  { q: 'Is SUKAI a Government Certified company?', a: 'Yes. SUKAI is a Government Certified technology infrastructure company with extensive experience in executing government tenders and public sector projects across India.' },
  { q: 'Do you operate across all of India?', a: 'Absolutely. We deliver installation, commissioning, and after-sales support across every state in India with a dedicated on-ground engineering team.' },
  { q: 'Which brands are you authorized to supply?', a: 'SUKAI is an authorized channel partner for Dell, HP, Lenovo, Cisco, Hikvision, Bosch, Honeywell, Samsung, LG, TP-Link, D-Link, CP Plus, APC and many other global brands.' },
  { q: 'Do you provide Annual Maintenance Contracts (AMC)?', a: 'Yes. We offer comprehensive AMC packages with defined SLAs, on-site support, remote monitoring, and preventive maintenance.' },
  { q: 'Can you handle end-to-end government tenders?', a: 'We specialize in the complete tender lifecycle \u2014 documentation, technical bidding, supply, installation, commissioning, compliance and long-term maintenance.' },
  { q: 'How quickly can projects be deployed?', a: 'Typical enterprise deployments range from a few days to a few weeks depending on scope. Our nationwide logistics ensures rapid mobilization.' },
]

// ============================ HELPERS ============================
export const scrollTo = (id) => { const el = document.querySelector(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

export const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } }
export const stagger = { show: { transition: { staggerChildren: 0.08 } } }

export function SectionHeading({ eyebrow, title, desc, light }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="text-center max-w-3xl mx-auto mb-14">
      {eyebrow && <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4" style={{ background: light ? 'rgba(0,157,255,0.12)' : 'rgba(0,157,255,0.1)', color: '#009DFF', border: '1px solid rgba(0,157,255,0.25)' }}>
        <Sparkles className="w-3.5 h-3.5" />{eyebrow}
      </motion.div>}
      <motion.h2 variants={fadeUp} className={`text-4xl md:text-5xl font-bold tracking-tight mb-4 ${light ? 'text-white' : 'text-[#0B1F3A]'}`}>{title}</motion.h2>
      {desc && <motion.p variants={fadeUp} className={`text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{desc}</motion.p>}
    </motion.div>
  )
}

export function AnimatedCounter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState('0')
  useEffect(() => {
    if (!inView) return
    const match = String(value).match(/(\d+)(.*)/)
    if (!match) { setDisplay(value); return }
    const target = parseInt(match[1]); const suffix = match[2] || ''
    let start = 0; const duration = 1600; const startTime = performance.now()
    const step = (t) => {
      const p = Math.min((t - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(start + (target - start) * eased) + suffix)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])
  return <span ref={ref}>{display}</span>
}

// ============================ NAVBAR ============================
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { setOpen: setQuoteOpen } = useQuote()
  const pathname = usePathname()
  const isHome = pathname === '/'
  // On non-home pages, always show scrolled (light) style since there's no dark hero
  const light = scrolled || !isHome
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${light ? 'bg-white/90 backdrop-blur-xl shadow-md border-b border-slate-200/60' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-white text-lg shadow-lg" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>S</div>
          <div className="leading-tight text-left">
            <div className={`text-xl font-black tracking-tight ${light ? 'text-[#0B1F3A]' : 'text-white'}`}>SUKAI</div>
            <div className={`text-[10px] font-medium tracking-widest uppercase ${light ? 'text-slate-500' : 'text-slate-300'}`}>Smart Infrastructure</div>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-1">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${pathname === n.href ? (light ? 'text-[#009DFF] bg-[#009DFF]/10' : 'text-white bg-white/10') : (light ? 'text-slate-700 hover:text-[#009DFF] hover:bg-slate-100' : 'text-white/90 hover:text-white hover:bg-white/10')}`}>{n.label}</Link>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919822754358" className={`flex items-center gap-2 text-sm font-semibold ${light ? 'text-[#0B1F3A]' : 'text-white'}`}>
            <PhoneCall className="w-4 h-4" />+91 98227 54358
          </a>
          <Button onClick={() => setQuoteOpen(true)} className="rounded-full font-semibold px-5 shadow-lg shadow-[#009DFF]/25 hover:shadow-[#009DFF]/50 transition-all" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>Request a Quote<ArrowRight className="w-4 h-4 ml-1" /></Button>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button className={`p-2 ${light ? 'text-[#0B1F3A]' : 'text-white'}`}><Menu className="w-6 h-6" /></button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-[#0B1F3A] text-white border-none">
            <div className="flex flex-col gap-1 mt-8">
              {NAV.map(n => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-left px-4 py-3 rounded-lg hover:bg-white/10 font-medium">{n.label}</Link>
              ))}
              <Link href="/careers" onClick={() => setOpen(false)} className="text-left px-4 py-3 rounded-lg hover:bg-white/10 font-medium">Careers</Link>
              <Link href="/blog" onClick={() => setOpen(false)} className="text-left px-4 py-3 rounded-lg hover:bg-white/10 font-medium">Blog</Link>
              <Button onClick={() => { setQuoteOpen(true); setOpen(false) }} className="mt-4 rounded-full" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>Request a Quote</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  )
}

// ============================ HERO ============================
export function Hero() {
  const { setOpen: setQuoteOpen } = useQuote()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start','end start'] })
  const y = useTransform(scrollYProgress, [0,1], [0,150])
  const opacity = useTransform(scrollYProgress, [0,0.8], [1,0])
  const badges = [
    { icon: Landmark, t: 'Government Certified' }, { icon: Globe2, t: 'Pan India Operations' },
    { icon: Gem, t: 'Enterprise Solutions' }, { icon: ShieldCheck, t: 'Security Experts' },
    { icon: Handshake, t: 'Authorized Dealer' }
  ]
  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 55%,#0B1F3A 100%)' }}>
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0" style={{ backgroundImage: `url(${IMG.hero1})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.28 }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(1200px 600px at 80% 20%, rgba(0,157,255,0.25), transparent), radial-gradient(800px 400px at 10% 80%, rgba(0,157,255,0.15), transparent)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(11,31,58,0.4) 0%, rgba(11,31,58,0.75) 100%)' }} />
      </motion.div>
      {/* grid overlay */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      <motion.div style={{ opacity }} className="container mx-auto px-6 relative z-10 pt-28 pb-16">
        <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-5xl">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#009DFF] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-white/90">Government Certified • Pan India • Since 2015</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[5.25rem] font-black text-white leading-[1.05] tracking-tight mb-6">
            Building India&apos;s Future <br className="hidden md:block" />Through <span style={{ background: 'linear-gradient(135deg,#009DFF,#7DD3FC)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Smart Technology</span> Infrastructure
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            Delivering enterprise-grade surveillance systems, IT infrastructure, networking, hardware solutions, LED display installations and government project execution across India — with a vision to expand globally.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-16">
            <Button onClick={() => setQuoteOpen(true)} size="lg" className="rounded-full h-14 px-8 text-base font-semibold shadow-2xl shadow-[#009DFF]/40 hover:shadow-[#009DFF]/70 hover:-translate-y-0.5 transition-all" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>
              Request a Quote<ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button onClick={() => window.location.href = '/services'} size="lg" variant="outline" className="rounded-full h-14 px-8 text-base font-semibold bg-white/5 backdrop-blur-md text-white border-white/30 hover:bg-white/10 hover:text-white">
              Explore Services<ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </motion.div>
          <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {badges.map((b, i) => (
              <motion.div key={i} whileHover={{ y: -4 }} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,157,255,0.15)' }}>
                  <b.icon className="w-4.5 h-4.5 text-[#009DFF]" />
                </div>
                <span className="text-white/90 text-sm font-medium leading-tight">{b.t}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ChevronDown className="w-5 h-5" /></motion.div>
      </motion.div>
    </section>
  )
}

// ============================ ABOUT ============================
export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle,rgba(0,157,255,0.08),transparent 70%)' }} />
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img src={IMG.city2} alt="SUKAI corporate headquarters" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent,rgba(11,31,58,0.6))' }} />
            </div>
            <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="absolute -bottom-8 -right-4 md:-right-12 bg-white rounded-2xl shadow-2xl p-6 max-w-xs border border-slate-100">
              <div className="flex items-center gap-3 mb-2"><Award className="w-8 h-8 text-[#009DFF]" /><div className="text-3xl font-black text-[#0B1F3A]"><AnimatedCounter value="10" />+</div></div>
              <div className="text-sm text-slate-600 font-medium">Years of engineering excellence across India</div>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 text-[#009DFF] border border-[#009DFF]/30 bg-[#009DFF]/5"><Sparkles className="w-3.5 h-3.5" />About SUKAI</div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] tracking-tight mb-6 leading-tight">India&apos;s Trusted Technology Infrastructure Partner</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-4">
              SUKAI is a Government Certified, Pan-India technology infrastructure company delivering enterprise-grade IT, surveillance, networking, LED displays and hardware solutions to government agencies, PSUs, corporates, hospitals, educational institutions and industries.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              With a decade of proven execution in government tenders and large-scale infrastructure projects, we are engineered for compliance, transparency and reliability. Our next chapter is global — expanding SUKAI as an internationally recognized smart security and infrastructure solutions provider.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[{ icon: Target, t: 'Our Mission', d: 'Empower enterprises and governments with reliable, world-class technology infrastructure.' },
                { icon: Eye, t: 'Our Vision', d: 'To be a globally recognized smart security and infrastructure leader from India.' },
                { icon: Gem, t: 'Core Values', d: 'Trust, quality, innovation, compliance, and long-term partnership.' },
                { icon: Rocket, t: 'Innovation', d: 'AI-driven surveillance, cloud-first infrastructure, and future-ready design.' }].map((v, i) => (
                  <motion.div key={i} whileHover={{ y: -4 }} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:shadow-lg transition-all">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                      <v.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="font-bold text-[#0B1F3A] mb-1">{v.t}</div>
                    <div className="text-sm text-slate-600 leading-relaxed">{v.d}</div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ SERVICES ============================
export function Services() {
  const { setOpen: setQuoteOpen } = useQuote()
  return (
    <section id="services" className="py-24 md:py-32 bg-[#F8F9FA] relative">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Our Services" title="Enterprise Technology Solutions" desc="Comprehensive infrastructure and security services engineered for government agencies, enterprises and industry leaders." />
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="group h-full overflow-hidden border-slate-200/80 hover:border-[#009DFF]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#0B1F3A]/10 hover:-translate-y-1 bg-white">
                <div className="relative h-52 overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(11,31,58,0.15),rgba(11,31,58,0.85))' }} />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/95 text-[#0B1F3A] hover:bg-white font-semibold">{s.tag}</Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/25" style={{ background: 'rgba(0,157,255,0.35)' }}>
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {s.features.map((f, k) => (
                      <div key={k} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#009DFF] flex-shrink-0" /><span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link href={`/services/${s.slug}`} className="flex items-center gap-1.5 text-[#009DFF] font-semibold text-sm group/btn hover:gap-2.5 transition-all">
                    Learn more<ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================ PRODUCTS ============================
export function Products() {
  const [cat, setCat] = useState('All')
  const filtered = cat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat)
  return (
    <section id="products" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Our Products" title="Premium Enterprise Hardware" desc="Authorized supplier of tier-1 enterprise technology across security, computing, networking and displays." />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PRODUCT_CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${cat === c ? 'text-white shadow-lg shadow-[#009DFF]/30' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`} style={cat === c ? { background: 'linear-gradient(135deg,#009DFF,#123E72)' } : {}}>{c}</button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div key={p.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
                <Card className="group overflow-hidden border-slate-200 hover:border-[#009DFF]/50 hover:shadow-xl transition-all bg-white">
                  <div className="aspect-square overflow-hidden bg-slate-100">
                    <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] uppercase tracking-widest text-[#009DFF] font-bold mb-1">{p.cat}</div>
                    <div className="font-bold text-[#0B1F3A] text-sm mb-2 leading-tight line-clamp-2">{p.name}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">{p.price}</span>
                      <ChevronRight className="w-4 h-4 text-[#009DFF]" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

// ============================ BRANDS ============================
export function Brands() {
  return (
    <section id="brands" className="py-20 bg-[#F8F9FA] border-y border-slate-200">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Our Partners" title="Authorized Dealer of Leading Global Technology Brands" desc="Direct partnerships with the world's most trusted enterprise technology brands." />
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#F8F9FA] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#F8F9FA] to-transparent pointer-events-none" />
          <motion.div animate={{ x: ['0%','-50%'] }} transition={{ repeat: Infinity, duration: 45, ease: 'linear' }} className="flex gap-4 w-max">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div key={i} className="flex-shrink-0 w-44 h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center px-4 shadow-sm hover:shadow-md transition-all hover:border-[#009DFF]/40">
                <span className="font-black text-lg text-[#0B1F3A] tracking-tight">{b}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ PROJECTS ============================
export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[#0B1F3A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading light eyebrow="Featured Projects" title="Delivered Across India" desc="Signature installations that showcase our engineering excellence and government-grade execution." />
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}>
              <Link href={`/projects/${p.slug}`}>
                <Card className="group h-full overflow-hidden bg-[#123E72]/40 backdrop-blur-md border-white/10 hover:border-[#009DFF]/40 transition-all cursor-pointer">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 40%,rgba(11,31,58,0.95))' }} />
                    <div className="absolute top-4 right-4"><Badge className="bg-emerald-500 text-white hover:bg-emerald-500">{p.status}</Badge></div>
                    <div className="absolute top-4 left-4"><Badge variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/30">{p.industry}</Badge></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white font-bold text-lg mb-1 leading-tight">{p.title}</div>
                      <div className="flex items-center gap-1.5 text-white/70 text-xs"><MapPin className="w-3 h-3" />{p.location}</div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-slate-300 text-sm mb-3 leading-relaxed">{p.desc}</p>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-[#009DFF] font-semibold"><Radar className="w-3.5 h-3.5" />{p.tech}</div>
                      <div className="text-white/70 flex items-center gap-1 group-hover:text-[#009DFF] transition-colors">View<ArrowRight className="w-3.5 h-3.5" /></div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================ GOVERNMENT ============================
export function Government() {
  const { setOpen: setQuoteOpen } = useQuote()
  const badges = [
    'Government Certified Company','Pan India Operations','Enterprise Solution Provider','Trusted Government Vendor',
    'Professional Installation Team','End-to-End Project Execution','Annual Maintenance Support','Authorized Technology Dealer',
    'Fast Nationwide Deployment','Reliable After-Sales Service'
  ]
  return (
    <section id="government" className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-30" style={{ background: 'radial-gradient(circle,rgba(0,157,255,0.4),transparent 70%)' }} />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10 border border-[#009DFF]/30"><Landmark className="w-3.5 h-3.5" />Government</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Government Certified &<br />Trusted Technology Partner</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              SUKAI is a Government Certified company with extensive experience in executing government tenders and large-scale public infrastructure projects. Our expertise spans procurement, documentation, technical evaluation, supply, installation, system integration, commissioning and long-term maintenance.
            </p>
            <p className="text-slate-300 leading-relaxed mb-8">
              We are committed to delivering transparent, compliant, secure and high-quality technology solutions that meet government standards and enterprise expectations.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['Procurement','Documentation','Supply','Installation','Execution','Compliance','Support','Maintenance'].map((s, i) => (
                <div key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium backdrop-blur-md">{s}</div>
              ))}
            </div>
            <Button onClick={() => setQuoteOpen(true)} size="lg" className="rounded-full h-12 px-7 font-semibold shadow-xl shadow-[#009DFF]/30" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>Partner With SUKAI<ArrowRight className="w-4 h-4 ml-2" /></Button>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid grid-cols-2 gap-3">
            {badges.map((b, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03 }} className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#009DFF]/40 transition-all flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: 'rgba(0,157,255,0.2)' }}>
                  <CheckCircle2 className="w-4 h-4 text-[#009DFF]" />
                </div>
                <div className="text-white text-sm font-medium leading-tight pt-1">{b}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ PAN INDIA ============================
export function PanIndia() {
  const highlights = ['Pan India Delivery','Nationwide Installation','Nationwide Technical Support','Remote Monitoring Solutions','Annual Maintenance Contracts','On-site Engineering Services']
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
              <div className="absolute inset-0 flex items-center justify-center p-10">
                {/* Stylized India map SVG */}
                <svg viewBox="0 0 400 480" className="w-full h-full">
                  <defs>
                    <linearGradient id="mapG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#009DFF" /><stop offset="1" stopColor="#38BDF8" /></linearGradient>
                    <filter id="glow"><feGaussianBlur stdDeviation="3" /></filter>
                  </defs>
                  <path d="M 200 40 C 240 60, 280 70, 300 100 C 320 130, 310 170, 320 200 C 330 240, 340 280, 320 320 C 300 360, 280 380, 260 400 C 240 430, 220 460, 200 460 C 180 460, 160 430, 140 400 C 120 380, 100 360, 90 320 C 80 280, 90 240, 100 200 C 110 170, 100 130, 120 100 C 140 70, 170 60, 200 40 Z" fill="url(#mapG)" opacity="0.15" stroke="#009DFF" strokeWidth="1.5" />
                  {[[200,90],[160,140],[240,140],[130,200],[200,210],[270,200],[150,270],[220,270],[280,290],[180,340],[240,360],[200,410]].map((c, i) => (
                    <g key={i}>
                      <circle cx={c[0]} cy={c[1]} r="6" fill="#009DFF" filter="url(#glow)"><animate attributeName="r" values="6;10;6" dur={`${2 + i * 0.2}s`} repeatCount="indefinite" /></circle>
                      <circle cx={c[0]} cy={c[1]} r="3" fill="white" />
                    </g>
                  ))}
                </svg>
              </div>
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white">
                <div className="text-xs font-bold tracking-widest uppercase opacity-70">Live Coverage</div>
                <div className="flex items-center gap-2 text-xs"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />Active Regions</div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-4xl font-black">28+ States</div>
                <div className="text-sm opacity-70">Nationwide operations & support</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 text-[#009DFF] border border-[#009DFF]/30 bg-[#009DFF]/5"><Globe2 className="w-3.5 h-3.5" />Pan India Operations</div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] leading-tight mb-6">Serving Clients Across India</h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              SUKAI delivers technology infrastructure solutions across India through a dedicated team of engineers and project specialists. From consultation and procurement to installation, commissioning, testing and long-term maintenance, we ensure seamless execution for government and commercial projects in every region of the country.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#009DFF]/40 transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                    <CheckCircle2 className="w-4 h-4 text-[#009DFF]" />
                  </div>
                  <span className="font-semibold text-[#0B1F3A] text-sm">{h}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ INDUSTRIES ============================
export function Industries() {
  return (
    <section id="industries" className="py-24 md:py-32 bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Industries" title="Trusted Across Every Sector" desc="From government agencies and hospitals to industry leaders — SUKAI delivers verticals-specific technology solutions." />
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {INDUSTRIES.map((it, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}>
              <Card className="group p-6 h-full text-center border-slate-200/80 hover:border-[#009DFF]/50 hover:shadow-xl transition-all bg-white">
                <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                  <it.icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-bold text-[#0B1F3A] text-sm">{it.name}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================ WHY CHOOSE ============================
export function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Why Choose SUKAI" title="Engineered for Excellence" desc="What makes SUKAI the preferred infrastructure partner for governments and enterprises across India." />
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {WHY_CHOOSE.map((w, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}>
              <Card className="group p-6 h-full border-slate-200/80 hover:border-[#009DFF]/50 hover:shadow-xl transition-all relative overflow-hidden bg-white">
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'radial-gradient(circle,rgba(0,157,255,0.15),transparent 70%)' }} />
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 relative" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                  <w.icon className="w-5.5 h-5.5 text-[#009DFF]" />
                </div>
                <div className="font-bold text-[#0B1F3A] mb-2 relative">{w.t}</div>
                <div className="text-sm text-slate-600 leading-relaxed relative">{w.d}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================ STATS ============================
export function Stats() {
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
      <div className="absolute inset-0" style={{ backgroundImage: `url(${IMG.hero1})`, backgroundSize: 'cover', opacity: 0.08 }} />
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-widest uppercase backdrop-blur-md flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-[#009DFF]" />Government Certified</div>
          <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-widest uppercase backdrop-blur-md flex items-center gap-2"><Globe2 className="w-3.5 h-3.5 text-[#009DFF]" />Pan India Operations</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {STATS.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-white mb-2" style={{ background: 'linear-gradient(135deg,#fff,#7DD3FC)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <AnimatedCounter value={s.v} />
              </div>
              <div className="text-slate-300 text-sm font-medium">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================ TESTIMONIALS ============================
export function Testimonials() {
  const [idx, setIdx] = useState(0)
  useEffect(() => { const t = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 6000); return () => clearInterval(t) }, [])
  return (
    <section className="py-24 md:py-32 bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Testimonials" title="Trusted by Leaders" desc="What our government and enterprise clients say about working with SUKAI." />
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
              <Card className="p-8 md:p-12 border-slate-200 shadow-xl relative overflow-hidden bg-white">
                <Quote className="absolute top-6 right-6 w-20 h-20 text-[#009DFF]/10" />
                <div className="flex gap-1 mb-5">{Array.from({ length: TESTIMONIALS[idx].rating }).map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
                <p className="text-xl md:text-2xl text-slate-700 leading-relaxed mb-6 font-medium">&ldquo;{TESTIMONIALS[idx].text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>{TESTIMONIALS[idx].name.split(' ').map(n => n[0]).join('')}</div>
                  <div>
                    <div className="font-bold text-[#0B1F3A]">{TESTIMONIALS[idx].name}</div>
                    <div className="text-sm text-slate-500">{TESTIMONIALS[idx].role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`h-2 rounded-full transition-all ${i === idx ? 'w-10 bg-[#009DFF]' : 'w-2 bg-slate-300'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================ FAQ ============================
export function FAQSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" desc="Everything you need to know about partnering with SUKAI." />
        <Accordion type="single" collapsible className="space-y-3">
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border border-slate-200 rounded-2xl px-6 hover:border-[#009DFF]/40 transition-colors">
              <AccordionTrigger className="text-left font-semibold text-[#0B1F3A] hover:no-underline py-5">{f.q}</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

// ============================ CONTACT ============================
export function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { toast.error('Please provide your name and email.'); return }
    setLoading(true)
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, source: 'contact_page' }) })
      const d = await r.json()
      if (r.ok) { toast.success(d.message || 'Thanks — our team will reach out shortly!'); setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' }) }
      else toast.error(d.error || 'Something went wrong.')
    } catch { toast.error('Network error. Please try again.') }
    setLoading(false)
  }
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle,#009DFF,transparent 70%)' }} />
      <div className="container mx-auto px-6 relative">
        <SectionHeading light eyebrow="Contact SUKAI" title="Let's Build Your Infrastructure" desc="Talk to our experts about your government tender, enterprise deployment, or infrastructure requirement." />
        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-4">
            {[{ icon: Mail, t: 'Email Us', d: 'sukaicomputers@gmail.com', href: 'mailto:sukaicomputers@gmail.com' },
              { icon: PhoneCall, t: 'Call Us', d: '+91 98227 54358', href: 'tel:+919822754358' },
              { icon: Clock, t: 'Business Hours', d: 'Mon–Sat • 9:30 AM – 7:00 PM' },
              { icon: MapPin, t: 'Head Office', d: 'Konark Udyog, 19/B, opp Sndt College, off Karve Road, Pandurang Colony, Erandwane, Pune 411038', href: 'https://maps.google.com/?q=Konark+Udyog+19B+Karve+Road+Erandwane+Pune' }].map((c, i) => (
                <motion.a key={i} href={c.href || '#'} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#009DFF]/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#009DFF] font-bold mb-1">{c.t}</div>
                    <div className="text-white font-semibold group-hover:text-[#009DFF] transition-colors">{c.d}</div>
                  </div>
                </motion.a>
              ))}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-52 bg-white/5">
              <iframe title="SUKAI Location" src="https://maps.google.com/maps?q=Konark+Udyog+19B+opposite+Sndt+College+Karve+Road+Erandwane+Pune+411038&t=&z=16&ie=UTF8&iwloc=&output=embed" className="w-full h-full grayscale opacity-90" loading="lazy" />
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-3">
            <Card className="p-6 md:p-8 bg-white border-none shadow-2xl">
              <h3 className="text-2xl font-bold text-[#0B1F3A] mb-1">Request a Quote</h3>
              <p className="text-slate-500 text-sm mb-6">Fill in the form — our team responds within 24 hours.</p>
              <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
                <div><Label htmlFor="name" className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Full Name *</Label><Input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-11" placeholder="Your name" /></div>
                <div><Label htmlFor="company" className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Company / Organization</Label><Input id="company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="mt-1.5 h-11" placeholder="Company name" /></div>
                <div><Label htmlFor="email" className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Email *</Label><Input id="email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1.5 h-11" placeholder="name@company.com" /></div>
                <div><Label htmlFor="phone" className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Phone</Label><Input id="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1.5 h-11" placeholder="+91" /></div>
                <div className="md:col-span-2">
                  <Label className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Service Required</Label>
                  <Select value={form.service} onValueChange={v => setForm({ ...form, service: v })}>
                    <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select a service" /></SelectTrigger>
                    <SelectContent>
                      {SERVICES.map(s => <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>)}
                      <SelectItem value="Other">Other / Multiple</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2"><Label htmlFor="msg" className="text-slate-700 font-semibold text-xs uppercase tracking-wider">Project Details</Label><Textarea id="msg" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1.5" placeholder="Tell us about your requirement, timeline and location..." /></div>
                <div className="md:col-span-2">
                  <Button type="submit" disabled={loading} size="lg" className="w-full h-12 rounded-xl font-semibold text-base shadow-lg shadow-[#009DFF]/30" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>
                    {loading ? 'Sending...' : <>Submit Request<ArrowRight className="w-4 h-4 ml-2" /></>}
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ CTA ============================
export function CTA() {
  const { setOpen: setQuoteOpen } = useQuote()
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl overflow-hidden p-10 md:p-16 relative" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${IMG.city3})`, backgroundSize: 'cover' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(11,31,58,0.9),rgba(18,62,114,0.85))' }} />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">Ready to build your next infrastructure project with SUKAI?</h3>
              <p className="text-slate-300">From single sites to nationwide rollouts — our engineering team is ready.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setQuoteOpen(true)} size="lg" className="rounded-full h-13 px-7 font-semibold shadow-xl shadow-[#009DFF]/40" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>Request a Quote<ArrowRight className="w-4 h-4 ml-2" /></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full h-13 px-7 font-semibold bg-white/5 backdrop-blur-md text-white border-white/30 hover:bg-white/10 hover:text-white">
                <a href="tel:+919822754358"><PhoneCall className="w-4 h-4 mr-2" />Talk to Expert</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================ FOOTER ============================
export function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 pt-20 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(0,157,255,0.5),transparent)' }} />
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center font-black text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>S</div>
              <div>
                <div className="text-2xl font-black text-white tracking-tight">SUKAI</div>
                <div className="text-[10px] font-medium tracking-widest uppercase text-slate-400">Smart Infrastructure</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-md">Government Certified, Pan-India technology infrastructure company delivering CCTV, IT, networking, LED and hardware solutions to governments and enterprises.</p>
            <div className="flex gap-3">
              {['Government Certified','Pan India','Enterprise'].map((b, i) => (
                <div key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#009DFF]">{b}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-bold text-white mb-4 text-sm uppercase tracking-widest">Quick Links</div>
            <ul className="space-y-2 text-sm">
              {[['About','/about'],['Services','/services'],['Projects','/projects'],['Products','/products'],['Case Studies','/case-studies'],['Government','/government'],['Industries','/industries'],['Careers','/careers'],['Blog','/blog'],['Contact','/contact']].map(([l,h]) => (<li key={h}><Link href={h} className="hover:text-[#009DFF] transition-colors">{l}</Link></li>))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-white mb-4 text-sm uppercase tracking-widest">Services</div>
            <ul className="space-y-2 text-sm">
              {[['CCTV Surveillance','/services/cctv-surveillance'],['Government Tenders','/services/government-tenders'],['IT Infrastructure','/services/it-infrastructure'],['Networking','/services/networking'],['Hardware Supply','/services/hardware-supply'],['LED Displays','/services/led-display-solutions'],['Air Conditioning','/services/air-conditioning']].map(([l,h]) => (<li key={h}><Link href={h} className="hover:text-[#009DFF] transition-colors">{l}</Link></li>))}
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <Link href="/company-profile" className="inline-flex items-center gap-1.5 text-[#009DFF] font-semibold text-xs hover:gap-2 transition-all"><Download className="w-3.5 h-3.5" />Company Profile</Link>
              <Link href="/brochure" className="inline-flex items-center gap-1.5 text-[#009DFF] font-semibold text-xs hover:gap-2 transition-all"><Download className="w-3.5 h-3.5" />Corporate Brochure</Link>
            </div>
          </div>
          <div>
            <div className="font-bold text-white mb-4 text-sm uppercase tracking-widest">Contact</div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-[#009DFF]" /><a href="mailto:sukaicomputers@gmail.com" className="hover:text-white">sukaicomputers@gmail.com</a></li>
              <li className="flex items-start gap-2"><PhoneCall className="w-4 h-4 mt-0.5 text-[#009DFF]" /><a href="tel:+919822754358" className="hover:text-white">+91 98227 54358</a></li>
              <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 text-[#009DFF]" /><span>Mon–Sat • 9:30 AM – 7:00 PM</span></li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-[#009DFF] flex-shrink-0" /><span>Konark Udyog, 19/B, opp Sndt College, off Karve Road, Pandurang Colony, Erandwane, Pune 411038</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>© 2026 SUKAI. All Rights Reserved.</div>
          <div className="flex gap-6"><Link href="#" className="hover:text-white">Privacy Policy</Link><Link href="#" className="hover:text-white">Terms</Link><Link href="/careers" className="hover:text-white">Careers</Link><Link href="/blog" className="hover:text-white">Blog</Link><Link href="/case-studies" className="hover:text-white">Case Studies</Link></div>
        </div>
      </div>
    </footer>
  )
}

// ============================ FLOATING WIDGETS ============================
export function FloatingWidgets() {
  const [show, setShow] = useState(false)
  useEffect(() => { const h = () => setShow(window.scrollY > 500); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  return (
    <>
      {/* Scroll progress */}
      <ScrollProgress />
      <div className="fixed right-5 bottom-5 md:bottom-6 z-40 flex flex-col gap-3">
        <a href="https://wa.me/919822754358?text=Hi%20SUKAI,%20I%20am%20interested%20in%20your%20services." target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-all">
          <MessageCircle className="w-6 h-6 text-white" />
        </a>
        <a href="tel:+919822754358" className="md:hidden w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-[#009DFF]/40 hover:scale-110 transition-all" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>
          <PhoneCall className="w-6 h-6 text-white" />
        </a>
        <AnimatePresence>
          {show && (
            <motion.button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="w-12 h-12 rounded-full flex items-center justify-center bg-[#0B1F3A] shadow-xl hover:scale-110 transition-transform">
              <ArrowUp className="w-5 h-5 text-white" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return <motion.div style={{ scaleX, transformOrigin: '0%' }} className="fixed top-0 left-0 right-0 h-1 z-[60]" role="progressbar">
    <div className="w-full h-full" style={{ background: 'linear-gradient(90deg,#009DFF,#38BDF8)' }} />
  </motion.div>
}

// ============================ QUOTE MODAL ============================
export function QuoteModal({ open, onOpenChange }) {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { toast.error('Please provide your name and email.'); return }
    setLoading(true)
    try {
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, source: 'quote_modal' }) })
      const d = await r.json()
      if (r.ok) { toast.success(d.message || 'Thanks — we will be in touch!'); setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' }); onOpenChange(false) }
      else toast.error(d.error || 'Something went wrong.')
    } catch { toast.error('Network error. Please try again.') }
    setLoading(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#0B1F3A]">Request a Quote</DialogTitle>
          <p className="text-sm text-slate-500">Share your requirement — our engineering team responds within 24 hours.</p>
        </DialogHeader>
        <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-2">
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Name *</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Company</Label><Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Email *</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1.5" /></div>
          <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Service</Label>
            <Select value={form.service} onValueChange={v => setForm({ ...form, service: v })}>
              <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select a service" /></SelectTrigger>
              <SelectContent>{SERVICES.map(s => <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>)}<SelectItem value="Other">Other</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Message</Label><Textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1.5" /></div>
          <div className="md:col-span-2"><Button disabled={loading} type="submit" size="lg" className="w-full rounded-xl font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{loading ? 'Sending...' : 'Send Request'}</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ============================ LOADING SCREEN ============================
export function LoadingScreen() {
  const [done, setDone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setDone(true), 900); return () => clearTimeout(t) }, [])
  if (done) return null
  return (
    <motion.div exit={{ opacity: 0 }} initial={{ opacity: 1 }} className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="text-center">
        <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4 text-4xl font-black text-white shadow-2xl" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>S</div>
        <div className="text-white text-2xl font-black tracking-tight">SUKAI</div>
        <div className="mt-3 h-1 w-40 mx-auto rounded-full bg-white/10 overflow-hidden">
          <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.2 }} className="h-full w-1/2 bg-[#009DFF] rounded-full" />
        </div>
      </motion.div>
    </motion.div>
  )
}

// ============================ MAIN APP ============================
function _App() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  return (
    <div className="min-h-screen bg-white text-[#0B1F3A] overflow-x-hidden">
      <LoadingScreen />
      <Toaster position="top-center" richColors />
      <Navbar onQuote={() => setQuoteOpen(true)} />
      <main>
        <Hero onQuote={() => setQuoteOpen(true)} />
        <About />
        <Services onQuote={() => setQuoteOpen(true)} />
        <Stats />
        <Products />
        <Brands />
        <Projects />
        <Government onQuote={() => setQuoteOpen(true)} />
        <PanIndia />
        <Industries />
        <WhyChoose />
        <Testimonials />
        <FAQSection />
        <CTA onQuote={() => setQuoteOpen(true)} />
        <Contact />
      </main>
      <Footer />
      <FloatingWidgets />
      <QuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} />
    </div>
  )
}

// App removed (replaced by page.js)

// ============================ SITE SHELL ============================
export function SiteShell({ children, hideNav = false }) {
  const [quoteOpen, setQuoteOpen] = useState(false)
  return (
    <QuoteContext.Provider value={{ open: quoteOpen, setOpen: setQuoteOpen }}>
      <div className="min-h-screen bg-white text-[#0B1F3A] overflow-x-hidden">
        <Toaster position="top-center" richColors />
        {!hideNav && <Navbar />}
        <main>{children}</main>
        <Footer />
        <FloatingWidgets />
        <QuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} />
      </div>
    </QuoteContext.Provider>
  )
}

// ============================ PAGE HEADER (for sub-pages) ============================
export function PageHeader({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
      {image && <div className="absolute inset-0 opacity-25" style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(11,31,58,0.65),rgba(11,31,58,0.9))' }} />
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="container mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          {eyebrow && <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-widest uppercase mb-5 backdrop-blur-md"><Sparkles className="w-3 h-3 text-[#009DFF]" />{eyebrow}</div>}
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05] mb-5">{title}</h1>
          {subtitle && <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  )
}

// ============================ AWARDS & CERTIFICATIONS ============================
export function Awards() {
  const items = [
    { icon: Landmark, t: 'Government Certified', d: 'Registered vendor for Government e-Marketplace (GeM) and public sector tenders.' },
    { icon: Award, t: 'ISO Grade Standards', d: 'Quality management aligned to ISO 9001 practices across all deployments.' },
    { icon: ShieldCheck, t: 'OEM Certified Teams', d: 'Certified installation engineers for Cisco, Hikvision, Bosch and more.' },
    { icon: Gem, t: 'Authorized Channel Partner', d: 'Direct authorized partnerships with Dell, HP, Lenovo, and 20+ global brands.' },
    { icon: Trophy, t: 'Landmark Deployments', d: 'Signature projects including the Balewadi Stadium government surveillance rollout.' },
    { icon: Handshake, t: 'Trusted by Enterprises', d: 'Long-standing AMC and vendor relationships with governments, hospitals and enterprises.' }
  ]
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Awards & Certifications" title="Recognized for Excellence" desc="Certifications, credentials, and OEM partnerships that back every project SUKAI delivers." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <Card className="p-6 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-xl transition-all bg-white group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                  <it.icon className="w-5 h-5 text-[#009DFF]" />
                </div>
                <div className="font-bold text-[#0B1F3A] mb-2">{it.t}</div>
                <div className="text-sm text-slate-600 leading-relaxed">{it.d}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================ AMC (Annual Maintenance) ============================
export function AMCSection() {
  const { setOpen: setQuoteOpen } = useQuote()
  const bullets = [
    'Preventive maintenance visits & health checks',
    '24/7 breakdown response with defined SLAs',
    'Remote monitoring & proactive alerts',
    'On-site engineer deployment nationwide',
    'Firmware & security updates',
    'Spare parts inventory & rapid replacement',
    'Quarterly reporting & compliance audits',
    'Dedicated account manager'
  ]
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#123E72 100%)' }}>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-25" style={{ background: 'radial-gradient(circle,rgba(0,157,255,0.4),transparent 70%)' }} />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 text-[#009DFF] bg-[#009DFF]/10 border border-[#009DFF]/30"><Wrench className="w-3.5 h-3.5" />AMC Services</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Annual Maintenance<br />Contracts</h2>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-lg">SUKAI offers comprehensive Annual Maintenance Contracts backed by clear SLAs, nationwide field engineering, and 24/7 support. Protect your infrastructure investment with predictable, professional maintenance from India&apos;s most trusted infrastructure partner.</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['24/7 Support','Nationwide Field Ops','SLA Backed','Dedicated Manager'].map((t, i) => (<div key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium backdrop-blur-md">{t}</div>))}
            </div>
            <Button onClick={() => setQuoteOpen(true)} size="lg" className="rounded-full h-12 px-7 font-semibold shadow-xl shadow-[#009DFF]/30" style={{ background: 'linear-gradient(135deg,#009DFF,#38BDF8)' }}>Request AMC Quote<ArrowRight className="w-4 h-4 ml-2" /></Button>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
                <CheckCircle2 className="w-5 h-5 text-[#009DFF] flex-shrink-0 mt-0.5" />
                <span className="text-white text-sm font-medium leading-tight">{b}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================ SITE SURVEY MODAL ============================
export function SiteSurveyModal({ open, onOpenChange }) {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { toast.error('Please provide name and email.'); return }
    setLoading(true)
    try {
      const r = await fetch('/api/site-survey', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, source: 'site_survey' }) })
      const d = await r.json()
      if (r.ok) { toast.success(d.message || 'Site survey request submitted!'); setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' }); onOpenChange(false) }
      else toast.error(d.error || 'Failed')
    } catch { toast.error('Network error') }
    setLoading(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader><DialogTitle className="text-2xl font-bold text-[#0B1F3A]">Request a Free Site Survey</DialogTitle><p className="text-sm text-slate-500">Our engineering team visits your location and provides a detailed technical assessment at no cost.</p></DialogHeader>
        <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-2">
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Name *</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Company</Label><Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Email *</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1.5" /></div>
          <div><Label className="text-xs uppercase tracking-wider font-semibold">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1.5" /></div>
          <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Site Address / Location</Label><Input value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="mt-1.5" placeholder="Site address, city, state" /></div>
          <div className="md:col-span-2"><Label className="text-xs uppercase tracking-wider font-semibold">Requirement Details</Label><Textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1.5" placeholder="Type of survey needed, timeline, existing infrastructure..." /></div>
          <div className="md:col-span-2"><Button disabled={loading} type="submit" size="lg" className="w-full rounded-xl font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{loading ? 'Sending...' : 'Book Free Site Survey'}</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ============================ DOWNLOADS SECTION ============================
export function Downloads() {
  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Resources" title="Download Our Company Materials" desc="Comprehensive company profile and product brochures to help you evaluate SUKAI as your infrastructure partner." />
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            { icon: FileText, t: 'Company Profile', d: 'Full overview of SUKAI — mission, capabilities, projects, partners, industries, and vision.', href: '/company-profile', cta: 'View & Download' },
            { icon: FileText, t: 'Corporate Brochure', d: 'Compact brochure highlighting services, products, technology partners and contact information.', href: '/brochure', cta: 'View & Download' }
          ].map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="p-6 md:p-8 h-full border-slate-200 hover:border-[#009DFF]/40 hover:shadow-xl transition-all bg-white group">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
                    <d.icon className="w-6 h-6 text-[#009DFF]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[#0B1F3A] text-lg mb-2">{d.t}</div>
                    <div className="text-sm text-slate-600 leading-relaxed mb-4">{d.d}</div>
                    <Link href={d.href} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white shadow-lg shadow-[#009DFF]/25 hover:shadow-[#009DFF]/50 transition-all" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>
                      <Download className="w-4 h-4" />{d.cta}
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
