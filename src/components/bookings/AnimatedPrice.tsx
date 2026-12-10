'use client'

import { animate } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { formatPaise } from '@/lib/format'

interface AnimatedPriceProps {
  /** Paise. */
  value: number
  className?: string
}

const DURATION_S = 0.5

// Rolls the displayed amount to the new value (from wherever it currently is); screen readers get the final amount only
export default function AnimatedPrice({ value, className }: AnimatedPriceProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const shown = useRef(value)
  const reduce = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const from = shown.current
    if (reduce || from === value) {
      shown.current = value
      el.textContent = formatPaise(value)
      return
    }
    el.textContent = formatPaise(from)
    const controls = animate(from, value, {
      duration: DURATION_S,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        shown.current = Math.round(latest)
        el.textContent = formatPaise(shown.current)
      },
      onComplete: () => {
        shown.current = value
        el.textContent = formatPaise(value)
      },
    })
    return () => controls.stop()
  }, [value, reduce])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {formatPaise(value)}
      </span>
      <span className="sr-only">{formatPaise(value)}</span>
    </span>
  )
}
