'use client'

import { animate, useInView } from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'

interface CountUpProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
  className?: string
}

// Counts from 0 to value when scrolled into view. The server HTML shows the final value (so it is
// right without JS); the reset to 0 happens in a layout effect, before the first paint after hydration.
export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.8,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = usePrefersReducedMotion()

  const format = useCallback(
    (n: number) =>
      `${prefix}${n.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`,
    [prefix, suffix, decimals]
  )

  useLayoutEffect(() => {
    const el = textRef.current
    if (el) el.textContent = format(reduce ? value : 0)
  }, [format, reduce, value])

  useEffect(() => {
    const el = textRef.current
    if (!el || !inView || reduce) return
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        el.textContent = format(latest)
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value, duration, format])

  return (
    <span ref={ref} className={className}>
      {/* Keyed on the final text so React replaces the node the animation rewrites */}
      <span key={format(value)} ref={textRef}>
        {format(value)}
      </span>
    </span>
  )
}
