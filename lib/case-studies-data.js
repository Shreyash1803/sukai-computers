export const CASE_STUDIES_DATA = [
  {
    slug: 'balewadi-stadium-transformation',
    title: 'Transforming Public Safety at Balewadi Stadium',
    subtitle: 'How SUKAI delivered a 200+ camera government-grade surveillance system with AI analytics.',
    industry: 'Sports Infrastructure',
    duration: '4 months',
    hero: 'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    problem: 'The Shree Shiv Chhatrapati Sports Complex needed a modern, government-grade surveillance system covering multiple arenas, entry gates, parking and public zones. The legacy analog system offered limited coverage, poor recording quality and no analytics for crowd management during large events.',
    solution: 'SUKAI designed a fully IP-based surveillance backbone with dedicated fiber connectivity, AI-driven video analytics for perimeter and crowd monitoring, and a redundant central control room capable of monitoring every arena simultaneously. The design followed government tender compliance with certified installation and long-term AMC.',
    technologies: ['Hikvision IP Cameras', 'PTZ Cameras', 'ANPR Systems', 'Milestone VMS', 'Cisco Networking', 'AI Video Analytics', 'Video Wall'],
    process: [
      { t: 'Discovery & Site Survey', d: '2-week detailed audit of the sports complex, RF and network assessment.' },
      { t: 'Compliance Design', d: 'Government-tender-compliant BOQ, architecture and documentation.' },
      { t: 'Supply & Staging', d: 'OEM-sourced equipment pre-imaged and staged at SUKAI facility.' },
      { t: 'Installation', d: 'Certified engineers deployed across arenas with minimal event disruption.' },
      { t: 'Commissioning', d: 'System integration, tuning of AI analytics and control-room operator training.' },
      { t: 'AMC', d: '24/7 monitoring, preventive maintenance and SLA-backed support.' }
    ],
    impact: [
      { k: '200+', v: 'Cameras Deployed' },
      { k: '99.9%', v: 'System Uptime' },
      { k: '100%', v: 'Tender Compliance' },
      { k: '4x', v: 'Coverage Improvement' }
    ],
    achievements: ['Zero-incident deployment during peak event season', 'Complete government tender compliance', 'AI analytics catching perimeter incidents in real-time', 'Centralized operations across multiple arenas'],
    lessons: 'Complex sports infrastructure projects benefit hugely from unified VMS, dedicated fiber and pre-staged equipment. Standardized processes make multi-arena rollouts predictable.'
  },
  {
    slug: 'government-multi-state-rollout',
    title: 'Nationwide Government Office Modernization',
    subtitle: 'Delivering standardized surveillance and IT infrastructure across state government offices.',
    industry: 'Government',
    duration: '18 months',
    hero: 'https://images.unsplash.com/photo-1490351267196-b7a67e26e41b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxzbWFydCUyMGNpdHl8ZW58MHx8fGJsdWV8MTc4NDc5Nzc1Nnww&ixlib=rb-4.1.0&q=85',
    problem: 'A state government needed unified surveillance, IT infrastructure and networking across 25+ offices with strict tender compliance, heterogeneous site conditions and tight timelines.',
    solution: 'SUKAI created a standardized reference architecture, deployed regional installation teams, and centralized documentation and compliance workflows. Each site got identical hardware BOQ, imaging and network topology.',
    technologies: ['IP Cameras', 'ANPR', 'Enterprise VMS', 'Cisco Switching', 'UPS Power Backup', 'Structured Cabling'],
    process: [
      { t: 'Master Design', d: 'Standardized architecture applicable to any government office.' },
      { t: 'Pilot Site', d: 'Executed 1 site end-to-end to validate design and process.' },
      { t: 'Regional Teams', d: 'Deployed certified installation teams in 4 regions.' },
      { t: 'Parallel Rollout', d: 'Ran 5-8 simultaneous site deployments with unified project management.' },
      { t: 'Central Compliance', d: 'Consolidated tender documentation and audit trail.' },
      { t: 'AMC', d: 'Ongoing SLA-backed maintenance across all 25+ sites.' }
    ],
    impact: [
      { k: '25+', v: 'Government Offices' },
      { k: '100%', v: 'Tender Compliance' },
      { k: '18 mo', v: 'From Kickoff to AMC' },
      { k: 'Zero', v: 'Compliance Issues' }
    ],
    achievements: ['Standardized architecture reused across all sites', 'Multi-state coordination with unified reporting', 'Consistent government-grade compliance', 'On-time delivery for every site'],
    lessons: 'Multi-site government rollouts succeed on standardization, staging and regional installation teams. Design once, deploy everywhere.'
  },
  {
    slug: 'enterprise-network-transformation',
    title: 'Zero-Downtime Enterprise Network Rollout',
    subtitle: 'How SUKAI upgraded a live corporate network across 5 cities without a single hour of downtime.',
    industry: 'Corporate',
    duration: '6 months',
    hero: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    problem: 'A pan-India enterprise client with aging network infrastructure needed a modern Wi-Fi 6, SD-WAN and firewall stack across 5 offices — but demanded zero business downtime and no impact to customer-facing systems.',
    solution: 'SUKAI engineered a parallel-run architecture where new infrastructure was deployed alongside legacy systems, tested end-to-end during off-hours, and cutover in phased windows. Each cutover was accompanied by 24/7 hyper-care support for a week.',
    technologies: ['Cisco Catalyst Switching', 'HPE Aruba Wi-Fi 6', 'Fortinet Firewalls', 'SD-WAN', 'Structured Cabling'],
    process: [
      { t: 'Assessment', d: 'Full network audit and traffic baseline across all 5 sites.' },
      { t: 'Design', d: 'Zero-downtime parallel-run architecture with cutover plan.' },
      { t: 'Staging', d: 'Pre-configured, tested and staged equipment at SUKAI facility.' },
      { t: 'Parallel Deploy', d: 'Deployed alongside legacy systems, no service interruption.' },
      { t: 'Cutover', d: 'Phased site-by-site cutover during off-hours with rollback plan.' },
      { t: 'Hyper-care', d: '1 week of 24/7 dedicated monitoring after each cutover.' }
    ],
    impact: [
      { k: 'Zero', v: 'Business Downtime' },
      { k: '5', v: 'Cities Transformed' },
      { k: '99.99%', v: 'Post-cutover Uptime' },
      { k: '3x', v: 'Faster Wi-Fi Throughput' }
    ],
    achievements: ['Successful zero-downtime cutover across 5 cities', 'Modern Wi-Fi 6 rollout with heat-map planning', 'Unified security policy across all sites', 'Reduced network incident tickets by 70%'],
    lessons: 'Zero-downtime transformations require parallel-run architecture, meticulous cutover planning and dedicated hyper-care windows.'
  }
]

export const getCaseStudy = (slug) => CASE_STUDIES_DATA.find(c => c.slug === slug)
