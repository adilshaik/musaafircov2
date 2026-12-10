'use client'

import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import useScrollReveal from '@/components/motion/useScrollReveal'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'

interface StaggerProps {
  children: ReactNode
  stagger?: number
  delay?: number
  once?: boolean
  as?: 'div' | 'ul' | 'ol'
  className?: string
}

const tags = { div: m.div, ul: m.ul, ol: m.ol }

// Container that reveals its StaggerItem descendants one after another when scrolled into view
export default function Stagger({
  children,
  stagger = 0.09,
  delay = 0,
  once = true,
  as = 'div',
  className,
}: StaggerProps) {
  const reduce = usePrefersReducedMotion()
  const Tag = tags[as]
  const { ref, state } = useScrollReveal<HTMLElement>(once)

  return (
    <Tag
      variants={{
        hidden: {},
        shown: {
          transition: {
            staggerChildren: reduce ? 0 : stagger,
            delayChildren: reduce ? 0 : delay,
          },
        },
      }}
      ref={ref}
      initial={false}
      animate={state}
      className={className}
    >
      {children}
    </Tag>
  )
}
