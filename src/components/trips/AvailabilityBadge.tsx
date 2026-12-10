import { cn } from '@/lib/utils'
import type { tripAvailability } from '@/lib/bookings/departures'

interface AvailabilityBadgeProps {
  state: ReturnType<typeof tripAvailability>['state']
  className?: string
}

const BADGE_STYLES = {
  full: 'bg-sunset text-white',
  ongoing: 'bg-stone text-white',
  completed: 'bg-white text-stone',
}

const BADGE_LABELS = { full: 'Fully booked', ongoing: 'In progress', completed: 'Completed' }

/** "Fully booked", "In progress" or "Completed"; renders nothing while the trip is open. */
export default function AvailabilityBadge({ state, className }: AvailabilityBadgeProps) {
  if (state === 'open') return null
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm',
        BADGE_STYLES[state],
        className
      )}
    >
      {BADGE_LABELS[state]}
    </span>
  )
}
