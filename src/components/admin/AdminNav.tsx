'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { cn } from '@/lib/utils'

const ADMIN_SECTIONS = [
  { href: '/admin/dashboard', label: 'Overview' },
  { href: '/admin/trips', label: 'Trips' },
  { href: '/admin/terms', label: 'Terms' },
  { href: '/admin/about', label: 'About' },
  { href: '/admin/users', label: 'Users' },
]

// Scrollable pill sub-nav shared by every admin page; the active pill glides between sections
export default function AdminNav() {
  const pathname = usePathname()
  const activeRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathname])

  return (
    <nav aria-label="Admin sections" className="-mx-(--gutter) overflow-x-auto px-(--gutter) scrollbar-none">
      <ul className="flex w-max gap-1 rounded-full bg-white p-1 shadow-soft">
        {ADMIN_SECTIONS.map((section) => {
          const active = pathname === section.href || pathname.startsWith(`${section.href}/`)
          return (
            <li key={section.href}>
              <Link
                ref={active ? activeRef : undefined}
                href={section.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
                  active ? 'text-sand' : 'text-forest hover:bg-sand-dark'
                )}
              >
                {active && (
                  <m.span
                    layoutId="admin-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-forest"
                  />
                )}
                <span className="relative">{section.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
