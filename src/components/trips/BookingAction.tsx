import Link from 'next/link'
import Button from '@/components/ui/Button'
import AvailabilityBadge from '@/components/trips/AvailabilityBadge'
import type { DepartureState } from '@/lib/bookings/departures'

/** Trip states that cannot be booked, plus an open trip that has no bookable batch yet. */
export type BookingActionState = Exclude<DepartureState, 'open'> | 'soon'

interface BookingActionProps {
  state: BookingActionState
  /** Condensed layout for the mobile bar. */
  compact?: boolean
}

const DISABLED_LABELS: Record<BookingActionState, string> = {
  full: 'Fully booked',
  completed: 'Trip completed',
  ongoing: 'Booking closed',
  soon: 'Dates coming soon',
}

// The call to action when a trip cannot be booked; bookable trips pick a batch through DepartureList
export default function BookingAction({ state, compact = false }: BookingActionProps) {
  const pointsToOtherTrips = state === 'completed' || state === 'ongoing'

  if (compact) {
    if (pointsToOtherTrips) {
      return (
        <Button href="/trips" variant="outline" size="sm" className="shrink-0">
          Upcoming trips
        </Button>
      )
    }
    return state === 'full' ? (
      <AvailabilityBadge state={state} className="shrink-0 whitespace-nowrap" />
    ) : (
      <Button disabled size="sm" className="shrink-0">
        {DISABLED_LABELS[state]}
      </Button>
    )
  }

  return (
    <div className="space-y-2">
      <Button disabled fullWidth>
        {DISABLED_LABELS[state]}
      </Button>
      {pointsToOtherTrips && (
        <Link
          href="/trips"
          className="flex min-h-11 items-center justify-center text-sm font-semibold text-forest underline focus-ring"
        >
          See upcoming trips
        </Link>
      )}
    </div>
  )
}
