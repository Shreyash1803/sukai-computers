export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'https://sukai.example.com'
  const services = ['cctv-surveillance', 'government-tenders', 'it-infrastructure', 'networking', 'hardware-supply', 'led-display-solutions', 'air-conditioning']
  const projects = ['balewadi-stadium-cctv', 'government-office-surveillance', 'corporate-office-infrastructure', 'hospital-security-systems', 'educational-institution-security', 'restaurant-led-display-chain', 'industrial-surveillance', 'retail-security-systems']
  const caseStudies = ['balewadi-stadium-transformation', 'government-multi-state-rollout', 'enterprise-network-transformation']
  const primary = ['', 'about', 'services', 'products', 'projects', 'government', 'industries', 'careers', 'blog', 'contact', 'case-studies', 'company-profile', 'brochure']
  const out = []
  const now = new Date()
  for (const p of primary) out.push({ url: `${base}/${p}`, lastModified: now, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.8 })
  for (const s of services) out.push({ url: `${base}/services/${s}`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 })
  for (const p of projects) out.push({ url: `${base}/projects/${p}`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 })
  for (const c of caseStudies) out.push({ url: `${base}/case-studies/${c}`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 })
  return out
}
