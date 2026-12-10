'use client'

import { m, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import useMediaQuery from '@/components/motion/useMediaQuery'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface ParallaxProps {
  children: ReactNode
  speed?: number
  className?: string
  innerClassName?: string
}

// Clipped box whose child drifts with scroll; speed is a fraction of the box height (halved on mobile, static for reduced motion)
export default function Parallax({
  children,
  speed = 0.12,
  className,
  innerClassName,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const amount = reduce ? 0 : isDesktop ? speed : speed / 2

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`${-amount * 100}%`, `${amount * 100}%`])

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <m.div
        className={cn('absolute inset-0 will-change-transform', innerClassName)}
        style={{ y, scale: 1 + amount * 2 }}
      >
        {children}
      </m.div>
    </div>
  )
}
