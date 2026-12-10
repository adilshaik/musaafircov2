'use client'

import { m } from 'framer-motion'
import type { KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

interface SegmentedTab<T extends string> {
  id: T
  label: string
}

interface SegmentedTabsProps<T extends string> {
  /** Prefix for tab/panel ids and the shared-layout indicator; panels use `${idPrefix}-panel-${id}`. */
  idPrefix: string
  label: string
  tabs: SegmentedTab<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

// Pill segmented control with a sliding indicator and arrow-key navigation
export default function SegmentedTabs<T extends string>({
  idPrefix,
  label,
  tabs,
  value,
  onChange,
  className,
}: SegmentedTabsProps<T>) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const next = tabs[(index + step + tabs.length) % tabs.length]
    onChange(next.id)
    document.getElementById(`${idPrefix}-tab-${next.id}`)?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={cn('flex gap-1 rounded-full bg-white p-1 shadow-soft', className)}>
      {tabs.map((tab, index) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            aria-selected={active}
            aria-controls={`${idPrefix}-panel-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'relative min-h-11 flex-1 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
              active ? 'text-sand' : 'text-forest'
            )}
          >
            {active && (
              <m.span
                layoutId={`${idPrefix}-pill`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-forest"
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
