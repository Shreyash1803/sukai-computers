import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { Resend } from 'resend'

let client
let db
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

async function getDb() {
  if (db) return db
  client = new MongoClient(process.env.MONGO_URL)
  await client.connect()
  db = client.db(process.env.DB_NAME || 'sukai_db')
  return db
}

const json = (data, status = 200) => NextResponse.json(data, {
  status,
  headers: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Admin-Password'
  }
})

const isAdmin = (request) => request.headers.get('x-admin-password') === process.env.ADMIN_PASSWORD

// ------ Rate limit (in-memory sliding window) ------
const rateBucket = new Map()
function rateLimit(ip, limit = 5, windowMs = 60_000) {
  const now = Date.now()
  const key = ip || 'unknown'
  const arr = (rateBucket.get(key) || []).filter(t => now - t < windowMs)
  if (arr.length >= limit) return false
  arr.push(now); rateBucket.set(key, arr); return true
}
const getIp = (req) => req.headers.get('x-forwarded-for')?.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'

// ------ Validation ------
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRe = /^[+\d][\d\s\-()]{6,20}$/
function validateLead({ name, email, phone, message }) {
  if (!name || String(name).trim().length < 2) return 'Please enter a valid name.'
  if (!email || !emailRe.test(String(email).trim())) return 'Please enter a valid email address.'
  if (phone && !phoneRe.test(String(phone).trim())) return 'Please enter a valid phone number.'
  if (message && String(message).length > 5000) return 'Message is too long.'
  return null
}

// ------ Email templates ------
const FROM = () => process.env.RESEND_FROM_EMAIL || 'SUKAI <onboarding@resend.dev>'
const TO_INTERNAL = () => process.env.LEAD_EMAIL_TO || 'sukaicomputers@gmail.com'

function internalEmailHtml(lead) {
  const rows = [
    ['Name', lead.name], ['Company', lead.company], ['Email', lead.email],
    ['Phone', lead.phone], ['Service', lead.service], ['Role', lead.role],
    ['Resume', lead.resume], ['Source', lead.source], ['Received', new Date(lead.createdAt).toLocaleString('en-IN')]
  ].filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:10px 14px;background:#F8F9FA;border:1px solid #e5e7eb;font-weight:600;color:#0B1F3A;width:160px">${k}</td><td style="padding:10px 14px;border:1px solid #e5e7eb;color:#334155">${String(v).replace(/</g, '&lt;')}</td></tr>`).join('')
  const message = lead.message ? `<div style="margin-top:16px;padding:16px;background:#F8F9FA;border-left:4px solid #009DFF;border-radius:6px;color:#334155;font-size:14px;line-height:1.6;white-space:pre-wrap">${String(lead.message).replace(/</g, '&lt;')}</div>` : ''
  return `<!DOCTYPE html><html><body style="margin:0;background:#f1f5f9;font-family:Inter,Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:24px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06)">
    <tr><td style="background:linear-gradient(135deg,#0B1F3A,#123E72);padding:28px 32px;color:#fff">
      <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#7DD3FC;font-weight:700">SUKAI • New Lead</div>
      <div style="font-size:22px;font-weight:800;margin-top:6px">New enquiry from ${lead.name}</div>
    </td></tr>
    <tr><td style="padding:26px 32px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px">${rows}</table>${message}
      <div style="margin-top:20px"><a href="mailto:${lead.email}" style="display:inline-block;padding:10px 18px;background:linear-gradient(135deg,#009DFF,#123E72);color:#fff;text-decoration:none;border-radius:999px;font-weight:600;font-size:13px">Reply to ${lead.name}</a></div>
    </td></tr>
    <tr><td style="padding:14px 32px 24px;font-size:11px;color:#94a3b8;border-top:1px solid #f1f5f9">Automatically forwarded by the SUKAI website. Do not reply to this email — click the button above to reply directly.</td></tr>
  </table></td></tr></table></body></html>`
}

function customerConfirmHtml(lead) {
  return `<!DOCTYPE html><html><body style="margin:0;background:#f1f5f9;font-family:Inter,Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:24px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06)">
    <tr><td style="background:linear-gradient(135deg,#0B1F3A,#123E72);padding:32px;color:#fff;text-align:center">
      <div style="width:52px;height:52px;background:linear-gradient(135deg,#009DFF,#38BDF8);border-radius:12px;line-height:52px;font-size:24px;font-weight:900;margin:0 auto 14px;color:#fff">S</div>
      <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#7DD3FC;font-weight:700">SUKAI • Enquiry Received</div>
      <div style="font-size:24px;font-weight:800;margin-top:10px">Thank you, ${lead.name.split(' ')[0]}!</div>
    </td></tr>
    <tr><td style="padding:28px 34px;color:#334155;font-size:15px;line-height:1.65">
      <p>We've received your enquiry with SUKAI — Government Certified, Pan-India technology infrastructure company. Our engineering team will review your requirement and respond within <b>24 business hours</b>.</p>
      ${lead.service ? `<p style="margin:16px 0;padding:14px 16px;background:#F8F9FA;border-left:4px solid #009DFF;border-radius:6px"><b style="color:#0B1F3A">Service of interest:</b> ${lead.service}</p>` : ''}
      <p><b>What happens next?</b></p>
      <ol style="padding-left:18px;color:#475569">
        <li>Our team reviews your requirement in detail</li>
        <li>A dedicated project specialist reaches out to understand scope</li>
        <li>We share a tailored proposal, timeline and quote</li>
      </ol>
      <p style="margin-top:20px">For urgent enquiries, feel free to reach us directly:</p>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="padding-right:18px"><a href="tel:+919822754358" style="color:#009DFF;text-decoration:none;font-weight:600">📞 +91 98227 54358</a></td>
        <td><a href="mailto:sukaicomputers@gmail.com" style="color:#009DFF;text-decoration:none;font-weight:600">✉️ sukaicomputers@gmail.com</a></td>
      </tr></table>
      <p style="margin-top:22px">Warm regards,<br/><b style="color:#0B1F3A">The SUKAI Team</b><br/><span style="color:#94a3b8;font-size:13px">Building India's Future Through Smart Technology Infrastructure</span></p>
    </td></tr>
    <tr><td style="padding:16px 34px 24px;font-size:11px;color:#94a3b8;background:#F8F9FA;border-top:1px solid #e5e7eb">
      <b style="color:#64748b">SUKAI — Government Certified Technology Infrastructure Partner</b><br/>
      Konark Udyog, 19/B, opp Sndt College, off Karve Road, Pandurang Colony, Erandwane, Pune 411038<br/>
      Mon–Sat • 9:30 AM – 7:00 PM • Pan India Operations
    </td></tr>
  </table></td></tr></table></body></html>`
}

async function sendLeadEmails(lead) {
  if (!resend) return { skipped: 'no_api_key' }
  const results = { internal: null, customer: null }
  try {
    const r1 = await resend.emails.send({
      from: FROM(), to: [TO_INTERNAL()], replyTo: lead.email,
      subject: `New Lead: ${lead.name}${lead.company ? ' — ' + lead.company : ''}${lead.service ? ' • ' + lead.service : ''}`,
      html: internalEmailHtml(lead),
      text: `New Lead from ${lead.name} <${lead.email}>\nCompany: ${lead.company || '-'}\nPhone: ${lead.phone || '-'}\nService: ${lead.service || '-'}\n\n${lead.message || ''}`
    })
    results.internal = r1?.error ? { error: r1.error.message } : { sent: true, id: r1?.data?.id }
  } catch (e) { results.internal = { error: e.message } }

  // Only send customer confirmation once domain is verified (env-toggle).
  if (process.env.EMAIL_CUSTOMER_CONFIRMATION === 'true') {
    try {
      const r2 = await resend.emails.send({
        from: FROM(), to: [lead.email],
        subject: `We've received your enquiry — SUKAI`,
        html: customerConfirmHtml(lead),
        text: `Hi ${lead.name},\n\nThank you for reaching out to SUKAI. Our engineering team will respond within 24 business hours.\n\nFor urgent needs: +91 98227 54358 | sukaicomputers@gmail.com\n\nRegards,\nSUKAI Team`
      })
      results.customer = r2?.error ? { error: r2.error.message } : { sent: true, id: r2?.data?.id }
    } catch (e) { results.customer = { error: e.message } }
  } else {
    results.customer = { skipped: 'unverified_domain' }
  }
  return results
}

// ============================ ROUTE HANDLERS ============================
export async function OPTIONS() { return json({}) }

export async function GET(request, { params }) {
  const resolved = await params
  const path = (resolved?.path || []).join('/')
  try {
    if (!path) return json({ service: 'SUKAI API', status: 'online', version: '2.0' })
    if (path === 'health') return json({ status: 'healthy', timestamp: new Date().toISOString() })
    if (path === 'testimonials') {
      const database = await getDb()
      const items = await database.collection('testimonials').find({ published: true }).sort({ order: 1, createdAt: -1 }).toArray()
      return json({ testimonials: items.map(t => ({ ...t, _id: undefined })) })
    }
    if (path === 'admin/leads') {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const database = await getDb()
      const leads = await database.collection('leads').find({}).sort({ createdAt: -1 }).limit(500).toArray()
      return json({ leads: leads.map(l => ({ ...l, _id: undefined })) })
    }
    if (path === 'admin/stats') {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const database = await getDb()
      const total = await database.collection('leads').countDocuments()
      const newCount = await database.collection('leads').countDocuments({ status: 'new' })
      const today = new Date(); today.setHours(0, 0, 0, 0)
      const todayCount = await database.collection('leads').countDocuments({ createdAt: { $gte: today.toISOString() } })
      return json({ total, new: newCount, today: todayCount })
    }
    if (path === 'admin/testimonials') {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const database = await getDb()
      const items = await database.collection('testimonials').find({}).sort({ createdAt: -1 }).toArray()
      return json({ testimonials: items.map(t => ({ ...t, _id: undefined })) })
    }
    return json({ error: 'Not found', path }, 404)
  } catch (e) { return json({ error: e.message }, 500) }
}

export async function POST(request, { params }) {
  const resolved = await params
  const path = (resolved?.path || []).join('/')
  try {
    const body = await request.json().catch(() => ({}))

    if (path === 'admin/login') {
      if (body.password === process.env.ADMIN_PASSWORD) return json({ success: true, token: process.env.ADMIN_PASSWORD })
      return json({ error: 'Invalid password' }, 401)
    }

    if (path === 'admin/testimonials') {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const t = {
        id: uuidv4(),
        name: String(body.name || '').trim(),
        role: String(body.role || '').trim(),
        text: String(body.text || '').trim(),
        rating: parseInt(body.rating || 5),
        featured: !!body.featured,
        published: body.published !== false,
        order: parseInt(body.order || 0),
        createdAt: new Date().toISOString()
      }
      if (!t.name || !t.text) return json({ error: 'Name and text required' }, 400)
      const database = await getDb()
      await database.collection('testimonials').insertOne(t)
      return json({ success: true, testimonial: { ...t } })
    }

    if (['contact', 'quote', 'leads', 'careers', 'site-survey'].includes(path)) {
      const ip = getIp(request)
      if (!rateLimit(ip, 6, 60_000)) return json({ error: 'Too many requests. Please wait a minute and try again.' }, 429)
      const err = validateLead(body)
      if (err) return json({ error: err }, 400)
      const database = await getDb()
      const lead = {
        id: uuidv4(),
        name: String(body.name).trim(),
        company: body.company ? String(body.company).trim() : '',
        email: String(body.email).trim().toLowerCase(),
        phone: body.phone ? String(body.phone).trim() : '',
        service: body.service ? String(body.service).trim() : '',
        message: body.message ? String(body.message).trim() : '',
        role: body.role ? String(body.role).trim() : '',
        resume: body.resume ? String(body.resume).trim() : '',
        source: body.source || path,
        status: 'new',
        createdAt: new Date().toISOString(),
        ip
      }
      await database.collection('leads').insertOne(lead)
      const emails = await sendLeadEmails(lead)
      return json({ success: true, message: 'Thank you! Our team will get back to you within 24 hours. A confirmation has been sent to your email.', leadId: lead.id, emails })
    }

    if (path === 'newsletter') {
      const { email } = body
      if (!email || !emailRe.test(email)) return json({ error: 'Valid email required' }, 400)
      const database = await getDb()
      await database.collection('newsletter').updateOne(
        { email: String(email).toLowerCase() },
        { $set: { email: String(email).toLowerCase(), subscribedAt: new Date().toISOString() } },
        { upsert: true }
      )
      return json({ success: true, message: 'Subscribed successfully' })
    }

    return json({ error: 'Not found', path }, 404)
  } catch (e) { return json({ error: e.message }, 500) }
}

export async function PATCH(request, { params }) {
  const resolved = await params
  const path = (resolved?.path || []).join('/')
  try {
    const body = await request.json().catch(() => ({}))
    if (path.startsWith('admin/leads/')) {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const id = path.split('/')[2]
      const database = await getDb()
      await database.collection('leads').updateOne({ id }, { $set: { status: body.status || 'new' } })
      return json({ success: true })
    }
    if (path.startsWith('admin/testimonials/')) {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const id = path.split('/')[2]
      const database = await getDb()
      const patch = {}
      for (const k of ['name', 'role', 'text', 'rating', 'featured', 'published', 'order']) if (k in body) patch[k] = body[k]
      await database.collection('testimonials').updateOne({ id }, { $set: patch })
      return json({ success: true })
    }
    return json({ error: 'Not found', path }, 404)
  } catch (e) { return json({ error: e.message }, 500) }
}

export async function DELETE(request, { params }) {
  const resolved = await params
  const path = (resolved?.path || []).join('/')
  try {
    if (path.startsWith('admin/testimonials/')) {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const id = path.split('/')[2]
      const database = await getDb()
      await database.collection('testimonials').deleteOne({ id })
      return json({ success: true })
    }
    if (path.startsWith('admin/leads/')) {
      if (!isAdmin(request)) return json({ error: 'Unauthorized' }, 401)
      const id = path.split('/')[2]
      const database = await getDb()
      await database.collection('leads').deleteOne({ id })
      return json({ success: true })
    }
    return json({ error: 'Not found', path }, 404)
  } catch (e) { return json({ error: e.message }, 500) }
}
