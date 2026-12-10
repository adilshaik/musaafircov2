'use client'

import { m } from 'framer-motion'
import { Timer } from 'lucide-react'
import { useNow } from '@/components/bookings/useNow'
import { formatDateTime } from '@/lib/format'
import { BOOKING_HOLD_MINUTES } from '@/lib/bookings/departures'
import { cn } from '@/lib/utils'

interface HoldCountdownProps {
  holdExpiresAt: string
}

const MS_PER_MINUTE = 60_000
const SECONDS_PER_MINUTE = 60
const HOLD_TOTAL_MS = BOOKING_HOLD_MINUTES * MS_PER_MINUTE
const URGENT_MS = 5 * MS_PER_MINUTE

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE)
  const seconds = totalSeconds % SECONDS_PER_MINUTE
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

// Live countdown for the seat hold with a draining bar; turns red in the last five minutes
export default function HoldCountdown({ holdExpiresAt }: HoldCountdownProps) {
  const now = useNow()
  const remaining = now === null ? null : new Date(holdExpiresAt).getTime() - now
  const urgent = remaining !== null && remaining <= URGENT_MS
  const share = remaining === null ? 1 : Math.min(1, Math.max(0, remaining / HOLD_TOTAL_MS))

  return (
    <div className={cn('space-y-2 rounded-2xl p-4', urgent ? 'bg-red-50' : 'bg-sunset/10')}>
      <div className="flex items-center justify-between gap-3">
        <p className={cn('flex items-center gap-2 text-sm font-semibold', urgent ? 'text-red-700' : 'text-sunset-dark')}>
          <Timer size={18} aria-hidden="true" />
          Seats held for you
        </p>
        <time
          dateTime={holdExpiresAt}
          className={cn('font-accent text-3xl leading-none tabular-nums', urgent ? 'text-red-700' : 'text-forest')}
        >
          {remaining === null ? '--:--' : formatRemaining(remaining)}
        </time>
      </div>
      <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-forest/10">
        <m.span
          initial={false}
          animate={{ scaleX: share }}
          transition={{ duration: 1, ease: 'linear' }}
          className={cn('block h-full origin-left rounded-full', urgent ? 'bg-red-600' : 'bg-sunset')}
        />
      </span>
      <p className="text-sm text-stone">
        Pay before <span className="font-semibold text-forest">{formatDateTime(holdExpiresAt)}</span>
      </p>
    </div>
  )
}
