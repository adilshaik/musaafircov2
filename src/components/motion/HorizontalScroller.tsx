'use client'

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface HorizontalScrollerProps {
  children: ReactNode
  label: string
  itemClassName?: string
  className?: string
}

const arrowClasses =
  'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-forest shadow-lift transition-all duration-200 hover:scale-105 active:scale-95 focus-ring md:flex cursor-pointer'

// Snap-scrolling card rail: edge-bleeds on mobile, edge fades, desktop prev/next buttons; each child becomes a snap item
export default function HorizontalScroller({
  children,
  label,
  itemClassName = 'w-[82%] sm:w-[46%] lg:w-[31%]',
  className,
}: HorizontalScrollerProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [update])

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current
    el?.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className={cn('relative', className)}>
      <div
        ref={trackRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-(--gutter) px-(--gutter) pb-4 scrollbar-none focus-ring sm:gap-6 md:mx-0 md:scroll-px-0 md:px-0"
      >
        {Children.map(children, (child) => (
          <div className={cn('shrink-0 snap-start', itemClassName)}>{child}</div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-sand to-transparent transition-opacity duration-300 md:-left-px',
          canPrev ? 'opacity-100' : 'opacity-0'
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-sand to-transparent transition-opacity duration-300',
          canNext ? 'opacity-100' : 'opacity-0'
        )}
      />

      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label={`Previous ${label}`}
          className={cn(arrowClasses, '-left-5')}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
      )}
      {canNext && (
        <button
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label={`Next ${label}`}
          className={cn(arrowClasses, '-right-5')}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
