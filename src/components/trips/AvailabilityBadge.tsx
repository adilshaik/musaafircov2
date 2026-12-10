import { cn } from '@/lib/utils'
import type { tripAvailability } from '@/lib/bookings/departures'

interface AvailabilityBadgeProps {
  state: ReturnType<typeof tripAvailability>['state']
  className?: string
}

/** "Fully booked" or "Completed"; renders nothing while the trip is open. */
export default function AvailabilityBadge({ state, className }: AvailabilityBadgeProps) {
  if (state === 'open') return null
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm',
        state === 'full' ? 'bg-sunset text-white' : 'bg-white text-stone',
        className
      )}
    >
      {state === 'full' ? 'Fully booked' : 'Completed'}
    </span>
  )
}
