'use client'

import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import useScrollReveal from '@/components/motion/useScrollReveal'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import {
  buildRevealVariants,
  type RevealVariant,
} from '@/components/motion/revealVariants'

type RevealTag = 'div' | 'li' | 'section' | 'article' | 'span'

interface RevealProps {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  duration?: number
  once?: boolean
  as?: RevealTag
  className?: string
}

const tags = {
  div: m.div,
  li: m.li,
  section: m.section,
  article: m.article,
  span: m.span,
}

// Reveals children when scrolled into view; use variant="mask" for images, "blur" for headings
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.8,
  once = true,
  as = 'div',
  className,
}: RevealProps) {
  const reduce = usePrefersReducedMotion()
  const Tag = tags[as]
  const { ref, state } = useScrollReveal<HTMLElement>(once)

  return (
    <Tag
      ref={ref}
      variants={buildRevealVariants(variant, reduce, duration, delay)}
      initial={false}
      animate={state}
      className={className}
    >
      {children}
    </Tag>
  )
}
