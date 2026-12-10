'use client'

import { m } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'

interface SeatMeterProps {
  /** Share of seats already taken, 0 to 1. */
  filled: number
  /** Tints the bar when only a few seats remain. */
  low: boolean
}

// Thin availability bar that grows from the left (transform only)
export default function SeatMeter({ filled, low }: SeatMeterProps) {
  return (
    <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-stone/15">
      <m.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: filled }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className={cn('block h-full origin-left rounded-full', low ? 'bg-sunset' : 'bg-forest/70')}
      />
    </span>
  )
}
