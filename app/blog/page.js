'use client'
import { motion } from 'framer-motion'
import { SiteShell, PageHeader } from '@/components/site'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, User, ArrowRight, Clock } from 'lucide-react'

const POSTS = [
  { title: 'The Future of AI-Powered Video Surveillance in Government Infrastructure', excerpt: 'How intelligent video analytics, thermal detection and ANPR are transforming public safety across smart cities in India.', category: 'Security Trends', date: 'June 12, 2025', read: '8 min', img: 'https://images.unsplash.com/photo-1609234153285-78b715b9dfd7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxDQ1RWJTIwc3VydmVpbGxhbmNlfGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85' },
  { title: 'Executing Government Tenders: A Complete Guide from Documentation to Delivery', excerpt: 'An inside look at SUKAI\u2019s proven methodology for winning and delivering complex government technology projects.', category: 'Government Infrastructure', date: 'June 05, 2025', read: '10 min', img: 'https://images.unsplash.com/photo-1564412892439-3a67b48bbebe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85' },
  { title: 'Structured Cabling & Data Center Design for Enterprise-Scale Deployments', excerpt: 'Best practices for future-ready network infrastructure that scales with your organization\u2019s growth.', category: 'Networking', date: 'May 28, 2025', read: '7 min', img: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { title: 'Choosing Enterprise Hardware: Dell, HP, Lenovo & the Total Cost of Ownership', excerpt: 'A comparative framework to help IT leaders choose the right hardware stack for their enterprise workloads.', category: 'Enterprise Hardware', date: 'May 20, 2025', read: '6 min', img: 'https://images.unsplash.com/photo-1643633927981-8c50f1746dde?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjB0ZWNobm9sb2d5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85' },
  { title: 'Digital Signage & LED Displays: Transforming Retail and Restaurant Experiences', excerpt: 'How large-format LED and video walls are elevating brand engagement across India\u2019s retail landscape.', category: 'Technology', date: 'May 12, 2025', read: '5 min', img: 'https://images.unsplash.com/photo-1638591752977-44dfbc05d6a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxMRUQlMjBkaXNwbGF5fGVufDB8fHxibHVlfDE3ODQ3OTc3NTZ8MA&ixlib=rb-4.1.0&q=85' },
  { title: 'Annual Maintenance Contracts: The Hidden Value of Long-Term Partnership', excerpt: 'Why AMC is not an expense but an investment in uptime, reliability and long-term infrastructure health.', category: 'Enterprise Services', date: 'May 05, 2025', read: '4 min', img: 'https://images.pexels.com/photos/5087172/pexels-photo-5087172.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
]

export default function BlogPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Insights & Blog" title="Technology Insights from SUKAI" subtitle="Expert perspectives on surveillance, government infrastructure, enterprise networking, and the future of smart technology in India." image="https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" />
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card className="group h-full overflow-hidden border-slate-200 hover:border-[#009DFF]/40 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 40%,rgba(11,31,58,0.5))' }} />
                    <div className="absolute top-4 left-4"><Badge className="bg-white/95 text-[#0B1F3A] hover:bg-white">{p.category}</Badge></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{p.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{p.read} read</span>
                    </div>
                    <h3 className="font-bold text-lg text-[#0B1F3A] mb-3 leading-snug group-hover:text-[#009DFF] transition-colors">{p.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{p.excerpt}</p>
                    <div className="flex items-center gap-1.5 text-[#009DFF] font-semibold text-sm group-hover:gap-2.5 transition-all">Read article<ArrowRight className="w-4 h-4" /></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
