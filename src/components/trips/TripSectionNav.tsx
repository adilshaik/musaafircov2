'use client'

import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import Container from '@/components/layout/Container'
import { cn } from '@/lib/utils'

export interface TripNavSection {
  id: string
  label: string
}

interface TripSectionNavProps {
  sections: TripNavSection[]
}

// A section counts as current while it crosses this band near the top of the viewport
const SPY_MARGIN = '-20% 0px -65% 0px'

// Sticky anchor chips with scroll-spy; the active chip is kept in view in the swipeable rail
export default function TripSectionNav({ sections }: TripSectionNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')
  const railRef = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: SPY_MARGIN }
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  useEffect(() => {
    const rail = railRef.current
    const chip = rail?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!rail || !chip) return
    rail.scrollTo({
      left: chip.offsetLeft - (rail.clientWidth - chip.offsetWidth) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [activeId, reduceMotion])

  return (
    <nav
      aria-label="Trip sections"
      className="sticky top-[var(--header-offset,calc(4rem+env(safe-area-inset-top)))] transition-[top] duration-300 ease-out-expo z-20 border-b border-stone/10 glass"
    >
      <Container>
        <div ref={railRef} className="relative flex gap-1 overflow-x-auto py-2 scrollbar-none">
          {sections.map(({ id, label }) => {
            const active = id === activeId
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'relative flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors focus-ring',
                  active ? 'text-white' : 'text-forest hover:bg-sand-dark'
                )}
              >
                {active && (
                  <m.span
                    layoutId="trip-nav-pill"
                    className="absolute inset-0 rounded-full bg-forest"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            )
          })}
        </div>
      </Container>
    </nav>
  )
}
