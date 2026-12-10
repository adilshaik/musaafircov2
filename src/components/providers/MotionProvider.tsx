'use client'

import { LazyMotion, MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

interface MotionProviderProps {
  children: ReactNode
}

const loadFeatures = () => import('@/components/providers/motionFeatures').then((mod) => mod.default)

// Lazy-loads framer-motion features for `m` components and honours the user's reduced-motion setting
export default function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
