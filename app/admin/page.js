'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Toaster, toast } from 'sonner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Shield, LogOut, Mail, Phone, Building, User, Calendar, MessageSquare, TrendingUp, Users, CheckCircle2, Search } from 'lucide-react'

export default function AdminPage() {
  const [pw, setPw] = useState('')
  const [token, setToken] = useState('')
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState({ total: 0, new: 0, today: 0 })
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('sukai_admin_token') : ''
    if (t) { setToken(t); loadData(t) }
  }, [])

  const loadData = async (t) => {
    setLoading(true)
    try {
      const [lr, sr] = await Promise.all([
        fetch('/api/admin/leads', { headers: { 'X-Admin-Password': t } }),
        fetch('/api/admin/stats', { headers: { 'X-Admin-Password': t } })
      ])
      if (lr.status === 401) { logout(); toast.error('Session expired'); return }
      const ld = await lr.json(); const sd = await sr.json()
      setLeads(ld.leads || []); setStats(sd)
    } catch { toast.error('Failed to load data') }
    setLoading(false)
  }

  const login = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
      const d = await r.json()
      if (r.ok && d.token) {
        setToken(d.token)
        localStorage.setItem('sukai_admin_token', d.token)
        toast.success('Welcome back!')
        loadData(d.token)
      } else toast.error(d.error || 'Invalid password')
    } catch { toast.error('Login failed') }
    setLoading(false)
  }

  const logout = () => { setToken(''); localStorage.removeItem('sukai_admin_token'); setLeads([]) }

  const updateStatus = async (id, status) => {
    try {
      await fetch(`/api/admin/leads/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'X-Admin-Password': token }, body: JSON.stringify({ status }) })
      setLeads(ls => ls.map(l => l.id === id ? { ...l, status } : l))
      toast.success('Updated')
    } catch { toast.error('Update failed') }
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>
        <Toaster position="top-center" richColors />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Card className="p-8 border-none shadow-2xl">
            <div className="flex flex-col items-center mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-lg" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}><Shield className="w-7 h-7 text-[#009DFF]" /></div>
              <h1 className="text-2xl font-black text-[#0B1F3A]">SUKAI Admin</h1>
              <p className="text-sm text-slate-500">Sign in to manage leads</p>
            </div>
            <form onSubmit={login} className="space-y-4">
              <div><Label className="text-xs uppercase tracking-wider font-semibold">Admin Password</Label><Input type="password" autoFocus value={pw} onChange={e => setPw(e.target.value)} className="mt-1.5 h-11" placeholder="Enter password" /></div>
              <Button disabled={loading || !pw} type="submit" className="w-full h-11 rounded-xl font-semibold" style={{ background: 'linear-gradient(135deg,#009DFF,#123E72)' }}>{loading ? 'Signing in...' : 'Sign In'}</Button>
            </form>
          </Card>
        </motion.div>
      </div>
    )
  }

  const filtered = leads
    .filter(l => filter === 'all' || l.status === filter)
    .filter(l => !search || (l.name + ' ' + l.email + ' ' + l.company + ' ' + l.service).toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-center" richColors />
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#123E72)' }}>S</div>
            <div><div className="font-black text-[#0B1F3A]">SUKAI Admin</div><div className="text-[10px] font-medium tracking-widest uppercase text-slate-500">Lead Management</div></div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-slate-600 hover:text-[#009DFF] font-medium">← Site</a>
            <Button onClick={logout} variant="outline" size="sm" className="rounded-full"><LogOut className="w-3.5 h-3.5 mr-1.5" />Logout</Button>
          </div>
        </div>
      </header>
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[{ icon: Users, l: 'Total Leads', v: stats.total, c: '#009DFF' },
            { icon: TrendingUp, l: 'New', v: stats.new, c: '#10B981' },
            { icon: Calendar, l: 'Today', v: stats.today, c: '#F59E0B' },
            { icon: CheckCircle2, l: 'Contacted', v: (stats.total || 0) - (stats.new || 0), c: '#8B5CF6' }].map((k, i) => (
            <Card key={i} className="p-5 border-slate-200">
              <div className="flex items-center justify-between mb-3"><k.icon className="w-5 h-5" style={{ color: k.c }} /></div>
              <div className="text-3xl font-black text-[#0B1F3A]">{k.v}</div>
              <div className="text-sm text-slate-500 font-medium">{k.l}</div>
            </Card>
          ))}
        </div>
        <Card className="border-slate-200">
          <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div><h2 className="text-lg font-bold text-[#0B1F3A]">Lead Inbox</h2><p className="text-sm text-slate-500">All submissions from website forms</p></div>
            <div className="flex gap-3">
              <div className="relative"><Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><Input placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-10 w-64" /></div>
              <Select value={filter} onValueChange={setFilter}><SelectTrigger className="w-36 h-10"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="new">New</SelectItem><SelectItem value="contacted">Contacted</SelectItem><SelectItem value="closed">Closed</SelectItem></SelectContent></Select>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {loading ? <div className="p-8 text-center text-slate-400">Loading...</div> : filtered.length === 0 ? <div className="p-8 text-center text-slate-400">No leads yet</div> : filtered.map((l, i) => (
              <motion.div key={l.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} className="p-5 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start gap-4 justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-bold text-[#0B1F3A]">{l.name}</span>
                      {l.company && <span className="text-sm text-slate-500">• {l.company}</span>}
                      <Badge variant="outline" className={l.status === 'new' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : l.status === 'contacted' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-100 text-slate-600 border-slate-200'}>{l.status}</Badge>
                      <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[10px]">{l.source}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-2">
                      <a href={`mailto:${l.email}`} className="flex items-center gap-1 hover:text-[#009DFF]"><Mail className="w-3.5 h-3.5" />{l.email}</a>
                      {l.phone && <a href={`tel:${l.phone}`} className="flex items-center gap-1 hover:text-[#009DFF]"><Phone className="w-3.5 h-3.5" />{l.phone}</a>}
                      {l.service && <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" />{l.service}</span>}
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(l.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                    </div>
                    {l.message && <div className="mt-2 text-sm text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-100"><MessageSquare className="w-3.5 h-3.5 inline mr-1.5 text-slate-400" />{l.message}</div>}
                    {l.resume && <div className="mt-2 text-xs"><a href={l.resume} target="_blank" rel="noreferrer" className="text-[#009DFF] font-semibold hover:underline">View Resume →</a></div>}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Select value={l.status} onValueChange={v => updateStatus(l.id, v)}><SelectTrigger className="w-32 h-9 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="new">New</SelectItem><SelectItem value="contacted">Contacted</SelectItem><SelectItem value="closed">Closed</SelectItem></SelectContent></Select>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
