'use client'

import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import {
  buildRevealVariants,
  type RevealVariant,
} from '@/components/motion/revealVariants'

interface StaggerItemProps {
  children: ReactNode
  variant?: RevealVariant
  duration?: number
  as?: 'div' | 'li'
  className?: string
}

const tags = { div: m.div, li: m.li }

// Child of Stagger; inherits the container's hidden/shown state
export default function StaggerItem({
  children,
  variant = 'up',
  duration = 0.7,
  as = 'div',
  className,
}: StaggerItemProps) {
  const reduce = usePrefersReducedMotion()
  const Tag = tags[as]

  return (
    <Tag variants={buildRevealVariants(variant, reduce, duration, 0)} className={className}>
      {children}
    </Tag>
  )
}
