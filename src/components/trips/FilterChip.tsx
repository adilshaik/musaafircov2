'use client'

import { m } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FilterChipProps {
  label: string
  selected: boolean
  onClick: () => void
}

export default function FilterChip({ label, selected, onClick }: FilterChipProps) {
  return (
    <m.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(
        'min-h-11 shrink-0 cursor-pointer rounded-full px-5 text-sm font-semibold whitespace-nowrap ring-1 ring-inset transition-colors duration-200 focus-ring',
        selected
          ? 'bg-forest text-sand ring-forest'
          : 'bg-white text-forest ring-stone/25 hover:ring-forest/50'
      )}
    >
      {label}
    </m.button>
  )
}
