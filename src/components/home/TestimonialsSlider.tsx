'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Testimonial } from '@/types/testimonial'
import TestimonialCard from '@/components/shared/TestimonialCard'
import { cn } from '@/lib/utils'

const AUTO_ADVANCE_MS = 5000
const SWIPE_DISTANCE = 50

/** Cards per view: matches the Tailwind md and lg breakpoints used on the items. */
const BREAKPOINTS = [
  { query: '(min-width: 1024px)', perView: 3 },
  { query: '(min-width: 768px)', perView: 2 },
]

function perViewNow(): number {
  return BREAKPOINTS.find((b) => window.matchMedia(b.query).matches)?.perView ?? 1
}

function subscribeToBreakpoints(onChange: () => void): () => void {
  const lists = BREAKPOINTS.map((b) => window.matchMedia(b.query))
  lists.forEach((list) => list.addEventListener('change', onChange))
  return () => lists.forEach((list) => list.removeEventListener('change', onChange))
}

function subscribeToVisibility(onChange: () => void): () => void {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

const arrowButtonClasses =
  'flex size-11 items-center justify-center rounded-full border-2 border-forest text-forest transition-[transform,background-color,color] duration-200 hover:bg-forest hover:text-sand active:scale-90 active:bg-forest active:text-sand focus-ring'

interface TestimonialsSliderProps {
  testimonials: Testimonial[]
}

export default function TestimonialsSlider({ testimonials }: TestimonialsSliderProps) {
  const reduceMotion = useReducedMotion()
  const perView = useSyncExternalStore(subscribeToBreakpoints, perViewNow, () => 1)
  const tabHidden = useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false
  )
  const [rawIndex, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const lastIndex = Math.max(0, testimonials.length - perView)
  const canSlide = lastIndex > 0
  const index = Math.min(rawIndex, lastIndex)
  const autoPlay = canSlide && !reduceMotion && !hovered && !focused && !tabHidden

  const next = () => setIndex((i) => (Math.min(i, lastIndex) >= lastIndex ? 0 : i + 1))
  const prev = () => setIndex((i) => (Math.min(i, lastIndex) <= 0 ? lastIndex : i - 1))

  useEffect(() => {
    if (!autoPlay) return
    const timer = window.setInterval(
      () => setIndex((i) => (Math.min(i, lastIndex) >= lastIndex ? 0 : i + 1)),
      AUTO_ADVANCE_MS
    )
    return () => window.clearInterval(timer)
  }, [autoPlay, lastIndex])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Traveller reviews"
      onPointerEnter={(event) => event.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <div className="-mx-3 -my-2 overflow-hidden py-6">
        <m.div
          aria-live={autoPlay ? 'off' : 'polite'}
          className="flex touch-pan-y items-stretch"
          animate={{ x: `${(-index * 100) / perView}%` }}
          transition={reduceMotion ? { duration: 0 } : { type: 'tween', duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onPanEnd={(_, info) => {
            if (info.offset.x <= -SWIPE_DISTANCE) next()
            else if (info.offset.x >= SWIPE_DISTANCE) prev()
          }}
        >
          {testimonials.map((t, i) => {
            const visible = i >= index && i < index + perView
            return (
              <div
                key={t.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${testimonials.length}`}
                inert={!visible}
                className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
              >
                <TestimonialCard testimonial={t} />
              </div>
            )
          })}
        </m.div>
      </div>

      {canSlide && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p aria-hidden="true" className="text-sm font-semibold tabular-nums text-stone sm:hidden">
            {index + 1} / {lastIndex + 1}
          </p>
          <div className="hidden flex-wrap sm:flex">
            {Array.from({ length: lastIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
                className="flex h-11 w-7 items-center justify-center rounded-full focus-ring"
              >
                <span
                  className={cn(
                    'h-2 rounded-full transition-all duration-500 ease-out-expo',
                    i === index ? 'w-7 bg-sunset' : 'w-2 bg-stone/30'
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={prev}
              className={arrowButtonClasses}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={next}
              className={arrowButtonClasses}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
