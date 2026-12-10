import Link from 'next/link'
import { cn, formatPrice } from '@/lib/utils'
import type { DepartureAvailability } from '@/types/booking'

export interface DepartureChoice {
  availability: DepartureAvailability
  /** Rupees per traveller. */
  price: number
  departed: boolean
}

interface DeparturePickerProps {
  tripSlug: string
  choices: DepartureChoice[]
}

const LOW_SEATS = 3

function unavailableReason(choice: DepartureChoice): string | null {
  if (choice.departed) return 'Departed'
  return choice.availability.seatsLeft <= 0 ? 'Fully booked' : null
}

export default function DeparturePicker({ tripSlug, choices }: DeparturePickerProps) {
  return (
    <ul className="space-y-3">
      {choices.map((choice) => {
        const { availability, price } = choice
        const reason = unavailableReason(choice)
        const classes = 'flex items-center justify-between gap-4 rounded-2xl border-2 p-4'
        const details = (
          <>
            <span>
              <span className="block text-sm font-semibold text-forest">{availability.label}</span>
              <span
                className={cn(
                  'block text-xs',
                  reason || availability.seatsLeft <= LOW_SEATS ? 'text-sunset-dark' : 'text-stone'
                )}
              >
                {reason ?? `${availability.seatsLeft} of ${availability.slotsTotal} seats left`}
              </span>
            </span>
            <span className="text-sm font-semibold text-forest">{formatPrice(price)}</span>
          </>
        )
        return (
          <li key={availability.departureId}>
            {reason ? (
              <div className={cn(classes, 'border-stone/20 bg-white opacity-60')}>{details}</div>
            ) : (
              <Link
                href={`/trips/${tripSlug}/book?departure=${encodeURIComponent(availability.departureId)}`}
                className={cn(
                  classes,
                  'border-stone/20 bg-white transition-colors hover:border-sunset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset'
                )}
              >
                {details}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
