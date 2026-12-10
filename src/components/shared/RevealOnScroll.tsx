'use client'

import type { ReactNode } from 'react'
import Reveal from '@/components/motion/Reveal'

interface RevealOnScrollProps {
  children: ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right' | 'none'
}

// Legacy API kept for existing pages; prefer motion/Reveal for new work
export default function RevealOnScroll({
  children,
  delay = 0,
  className,
  direction = 'up',
}: RevealOnScrollProps) {
  return (
    <Reveal variant={direction === 'none' ? 'fade' : direction} delay={delay} className={className}>
      {children}
    </Reveal>
  )
}
