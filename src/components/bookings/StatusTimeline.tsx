'use client'

import { m } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'
import type { BookingStatus } from '@/types/booking'

type StepState = 'done' | 'current' | 'upcoming' | 'failed'

interface Step {
  label: string
  state: StepState
}

interface StatusTimelineProps {
  status: BookingStatus
}

const TIMELINE: Record<BookingStatus, Step[]> = {
  pending_payment: [
    { label: 'Booked', state: 'done' },
    { label: 'Pay', state: 'current' },
    { label: 'Confirmed', state: 'upcoming' },
  ],
  payment_submitted: [
    { label: 'Booked', state: 'done' },
    { label: 'Paid', state: 'done' },
    { label: 'Verifying', state: 'current' },
  ],
  confirmed: [
    { label: 'Booked', state: 'done' },
    { label: 'Paid', state: 'done' },
    { label: 'Confirmed', state: 'done' },
  ],
  rejected: [
    { label: 'Booked', state: 'done' },
    { label: 'Paid', state: 'done' },
    { label: 'Not verified', state: 'failed' },
  ],
  cancelled: [
    { label: 'Booked', state: 'done' },
    { label: 'Pay', state: 'upcoming' },
    { label: 'Cancelled', state: 'failed' },
  ],
}

// Three-step progress for a booking; connectors fill and dots spring in when the status changes
export default function StatusTimeline({ status }: StatusTimelineProps) {
  const steps = TIMELINE[status]

  return (
    <ol aria-label="Booking progress" className="mx-auto flex max-w-xs items-start">
      {steps.map((step, index) => {
        const reached = step.state !== 'upcoming'
        return (
          <li
            key={step.label}
            aria-current={step.state === 'current' ? 'step' : undefined}
            className={cn('flex flex-1 flex-col items-center gap-2', index > 0 && 'relative')}
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 overflow-hidden rounded-full bg-stone/20"
              >
                <m.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: reached ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: EASE_OUT_EXPO }}
                  className={cn('block h-full origin-left', step.state === 'failed' ? 'bg-red-500' : 'bg-emerald-500')}
                />
              </span>
            )}
            <m.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22, delay: index * 0.15 }}
              className={cn(
                'relative flex size-8 items-center justify-center rounded-full text-white',
                step.state === 'done' && 'bg-emerald-500',
                step.state === 'failed' && 'bg-red-500',
                step.state === 'current' && 'bg-sunset ring-4 ring-sunset/25',
                step.state === 'upcoming' && 'bg-stone/25'
              )}
            >
              {step.state === 'done' && <Check size={16} strokeWidth={3} aria-hidden="true" />}
              {step.state === 'failed' && <X size={16} strokeWidth={3} aria-hidden="true" />}
              {step.state === 'current' && <span className="size-2.5 animate-pulse rounded-full bg-white" />}
            </m.span>
            <span
              className={cn(
                'text-center text-xs font-semibold leading-tight',
                step.state === 'upcoming' ? 'text-stone' : step.state === 'failed' ? 'text-red-700' : 'text-forest'
              )}
            >
              {step.label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
