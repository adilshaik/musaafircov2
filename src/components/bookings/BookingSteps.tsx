'use client'

import { m } from 'framer-motion'
import { Check } from 'lucide-react'
import Container from '@/components/layout/Container'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'

export const BOOKING_STEP_LABELS = ['Choose batch', 'Travellers', 'Payment'] as const

interface BookingStepsProps {
  /** Zero-based index of the active step; the label count means every step is done. */
  current: number
}

// Dark progress band that tucks under PageHeader; connectors fill with a transform-only animation
export default function BookingSteps({ current }: BookingStepsProps) {
  return (
    <div className="relative -mt-6 bg-forest pb-8 md:-mt-12 md:pb-12">
      <Container narrow>
        <ol aria-label="Booking progress" className="flex items-start">
          {BOOKING_STEP_LABELS.map((label, index) => {
            const done = index < current
            const active = index === current
            return (
              <li
                key={label}
                aria-current={active ? 'step' : undefined}
                className={cn('flex flex-1 flex-col items-center gap-2', index > 0 && 'relative')}
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 overflow-hidden rounded-full bg-sand/20"
                  >
                    <m.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: index <= current ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                      className="block h-full origin-left bg-sunset"
                    />
                  </span>
                )}
                <m.span
                  initial={false}
                  animate={{ scale: active ? 1.1 : 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className={cn(
                    'relative flex size-8 items-center justify-center rounded-full font-accent text-base ring-2 transition-colors duration-300',
                    done && 'bg-sunset text-white ring-sunset',
                    active && 'bg-sand text-forest ring-sunset',
                    !done && !active && 'bg-forest-light text-sand/60 ring-sand/20'
                  )}
                >
                  {done ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : index + 1}
                </m.span>
                <span
                  className={cn(
                    'text-center text-xs font-semibold leading-tight transition-colors duration-300',
                    done || active ? 'text-sand' : 'text-sand/50'
                  )}
                >
                  {label}
                  <span className="sr-only">{done ? ' (done)' : active ? ' (current step)' : ''}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </Container>
    </div>
  )
}
