'use client'

import { m, useScroll, useSpring } from 'framer-motion'

// Slim fixed progress bar driven by page scroll (transform only)
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-linear-to-r from-sunset via-amber-400 to-sunset-dark"
    />
  )
}
