'use client'

import { useRef, useState } from 'react'
import { ChevronDown, Home, Utensils } from 'lucide-react'
import { m, useScroll, useSpring } from 'framer-motion'
import type { ItineraryDay } from '@/types/trip'
import Reveal from '@/components/motion/Reveal'
import Collapsible from '@/components/trips/Collapsible'
import { cn } from '@/lib/utils'

interface ItineraryProps {
  days: ItineraryDay[]
}

// Timeline whose line draws itself as the section scrolls past; days expand independently
export default function Itinerary({ days }: ItineraryProps) {
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set(days.slice(0, 1).map((d) => d.day)))
  const listRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  const toggle = (day: number) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(day)) next.delete(day)
      else next.add(day)
      return next
    })

  return (
    <div ref={listRef} className="relative">
      <div aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 rounded-full bg-stone/20">
        <m.div style={{ scaleY: progress }} className="h-full origin-top rounded-full bg-sunset" />
      </div>
      <ol className="space-y-4">

      {days.map((day) => {
        const isOpen = expanded.has(day.day)
        const panelId = `itinerary-day-${day.day}`
        return (
          <Reveal key={day.day} as="li" variant="up" className="relative pl-14">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-0 left-0 flex size-10 items-center justify-center rounded-full font-accent text-xl ring-4 ring-sand transition-colors duration-300',
                isOpen ? 'bg-sunset-dark text-white' : 'bg-white text-sunset-dark shadow-soft'
              )}
            >
              {day.day}
            </span>

            <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
              <button
                type="button"
                onClick={() => toggle(day.day)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-14 w-full cursor-pointer items-center gap-3 p-4 text-left transition-colors hover:bg-sand/60 focus-ring sm:p-5"
              >
                <span className="min-w-0 flex-1">
                  <span className="mb-0.5 block text-xs font-semibold uppercase tracking-wider text-sunset-dark">
                    Day {day.day}
                  </span>
                  <span className="block font-semibold text-forest wrap-break-word">{day.title}</span>
                </span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={cn('shrink-0 text-stone transition-transform duration-300', isOpen && 'rotate-180')}
                />
              </button>

              <Collapsible open={isOpen}>
                <div id={panelId} className="space-y-3 border-t border-stone/10 px-4 pt-4 pb-5 sm:px-5">
                  <p className="text-base leading-relaxed whitespace-pre-line text-stone wrap-break-word">
                    {day.description}
                  </p>
                  {day.meals && day.meals.length > 0 && (
                    <p className="flex items-center gap-2 text-sm text-stone">
                      <Utensils size={14} className="shrink-0 text-sunset-dark" aria-hidden="true" />
                      {day.meals.join(' · ')}
                    </p>
                  )}
                  {day.stay && (
                    <p className="flex items-center gap-2 text-sm text-stone wrap-break-word">
                      <Home size={14} className="shrink-0 text-sunset-dark" aria-hidden="true" />
                      {day.stay}
                    </p>
                  )}
                </div>
              </Collapsible>
            </div>
          </Reveal>
        )
      })}
      </ol>
    </div>
  )
}
