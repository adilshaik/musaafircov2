import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'

interface AdminPageHeaderProps {
  title: string
  description?: string
  backHref?: string
  backLabel?: string
  /** Primary actions, shown beside the title from sm: up and below it on phones. */
  actions?: ReactNode
}

// Compact page intro for admin screens: optional back link, title, description and action slot
export default function AdminPageHeader({
  title,
  description,
  backHref,
  backLabel,
  actions,
}: AdminPageHeaderProps) {
  return (
    <Reveal duration={0.4} className="space-y-2">
      {backHref && (
        <Link
          href={backHref}
          className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-sunset-dark transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
        >
          <ChevronLeft size={18} aria-hidden="true" />
          {backLabel}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset-dark">Admin</p>
          <h1 className="mt-1 break-words font-display text-3xl font-bold text-forest md:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-stone">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </Reveal>
  )
}
