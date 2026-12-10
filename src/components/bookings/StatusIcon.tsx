'use client'

import { m } from 'framer-motion'
import { Clock, X } from 'lucide-react'
import ConfettiBurst from '@/components/bookings/ConfettiBurst'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'
import type { BookingStatus } from '@/types/booking'

interface StatusIconProps {
  status: BookingStatus
}

const TONES: Record<BookingStatus, string> = {
  pending_payment: 'bg-sunset/15 text-sunset-dark',
  payment_submitted: 'bg-sunset/15 text-sunset-dark',
  confirmed: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
  cancelled: 'bg-stone/15 text-stone',
}

// Large status glyph: a drawn check with a burst when confirmed, a pulsing clock while waiting
export default function StatusIcon({ status }: StatusIconProps) {
  const waiting = status === 'pending_payment' || status === 'payment_submitted'

  return (
    <div className="relative mx-auto flex size-20 items-center justify-center">
      {waiting && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-sunset/20" />}
      <m.span
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 18 }}
        className={cn('relative flex size-20 items-center justify-center rounded-full', TONES[status])}
      >
        {status === 'confirmed' ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-10">
            <m.path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
            />
          </svg>
        ) : waiting ? (
          <Clock size={36} aria-hidden="true" />
        ) : (
          <X size={36} strokeWidth={2.6} aria-hidden="true" />
        )}
      </m.span>
      {status === 'confirmed' && <ConfettiBurst />}
    </div>
  )
}
