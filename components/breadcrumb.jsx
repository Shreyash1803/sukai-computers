'use client'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="container mx-auto px-6 pt-24 pb-2">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <li><Link href="/" className="flex items-center gap-1 hover:text-[#009DFF]"><Home className="w-3.5 h-3.5" /><span className="sr-only">Home</span></Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            {it.href && i < items.length - 1 ? (
              <Link href={it.href} className="hover:text-[#009DFF]">{it.label}</Link>
            ) : (
              <span className="text-[#0B1F3A] font-medium" aria-current="page">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
