'use client'

import { m } from 'framer-motion'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'

const PARTICLE_COLOURS = ['bg-sunset', 'bg-emerald-500', 'bg-sky', 'bg-amber-400', 'bg-forest']
const PARTICLE_COUNT = 16
const BASE_DISTANCE = 64
const DISTANCE_STEP = 16
const DISTANCE_STEPS = 3
const FULL_TURN_DEG = 360

// Deterministic so server and client render the same markup
const particles = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
  const angle = (index / PARTICLE_COUNT) * Math.PI * 2
  const distance = BASE_DISTANCE + (index % DISTANCE_STEPS) * DISTANCE_STEP
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    rotate: (index % 2 === 0 ? 1 : -1) * (FULL_TURN_DEG / 2 + index * 20),
    colour: PARTICLE_COLOURS[index % PARTICLE_COLOURS.length],
    round: index % 3 === 0,
  }
})

// One-shot burst of confetti-like specks around its parent's centre; transform and opacity only
export default function ConfettiBurst() {
  const reduce = usePrefersReducedMotion()
  if (reduce) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {particles.map((particle, index) => (
        <m.span
          key={index}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ x: particle.x, y: particle.y, scale: 1, opacity: 0, rotate: particle.rotate }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO, opacity: { delay: 0.4, duration: 0.7 } }}
          className={cn('absolute size-2.5', particle.colour, particle.round ? 'rounded-full' : 'rounded-xs')}
        />
      ))}
    </div>
  )
}
