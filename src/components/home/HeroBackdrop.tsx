'use client'

import Image from 'next/image'
import { m, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'

const DRIFT = '22%'
const SCALE_START = 1.05
const SCALE_END = 1.2

// Scroll-linked hero photo with gradient scrims and drifting sun glows (transform/opacity only)
export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : DRIFT])
  const scale = useTransform(scrollYProgress, [0, 1], [SCALE_START, reduce ? SCALE_START : SCALE_END])

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-forest">
      <m.div className="absolute inset-0 will-change-transform" style={{ y, scale }}>
        <Image
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2000"
          alt=""
          fill
          priority
          className="animate-hero-zoom object-cover object-center opacity-60"
          sizes="100vw"
        />
      </m.div>
      <div className="absolute inset-0 bg-linear-to-b from-forest/50 via-forest/55 to-forest/95" />
      <div className="absolute -right-24 top-20 size-72 animate-float rounded-full bg-sunset/30 blur-3xl md:size-[28rem]" />
      <div className="absolute -left-20 bottom-24 size-64 animate-float rounded-full bg-sky/15 blur-3xl [animation-delay:-3.5s] md:size-96" />
    </div>
  )
}
