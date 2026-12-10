import Link from 'next/link'
import { CalendarDays, ChevronRight } from 'lucide-react'
import Pressable from '@/components/motion/Pressable'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SeatMeter from '@/components/bookings/SeatMeter'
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

const CARD_CLASSES =
  'grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 rounded-3xl border-2 bg-white p-4 sm:grid-cols-[auto_1fr_auto_auto] sm:p-5'

export default function DeparturePicker({ tripSlug, choices }: DeparturePickerProps) {
  return (
    <Stagger as="ul" stagger={0.07} className="space-y-3">
      {choices.map((choice) => {
        const { availability, price } = choice
        const reason = unavailableReason(choice)
        const low = availability.seatsLeft <= LOW_SEATS
        const details = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                'row-span-2 flex size-12 shrink-0 items-center justify-center rounded-2xl sm:row-span-1',
                reason ? 'bg-stone/10 text-stone' : 'bg-sunset/10 text-sunset-dark'
              )}
            >
              <CalendarDays size={22} />
            </span>
            <span className="min-w-0 space-y-1.5">
              <span className="block text-base font-semibold text-forest">{availability.label}</span>
              <span className={cn('block text-sm', reason || low ? 'text-sunset-dark' : 'text-stone')}>
                {reason ?? `${availability.seatsLeft} of ${availability.slotsTotal} seats left`}
              </span>
              {!reason && (
                <SeatMeter
                  filled={availability.slotsTotal > 0 ? availability.seatsTaken / availability.slotsTotal : 1}
                  low={low}
                />
              )}
            </span>
            <span className="flex items-baseline gap-1.5 sm:block sm:text-right">
              <span className="block font-accent text-2xl leading-none text-forest">{formatPrice(price)}</span>
              <span className="block text-xs text-stone">per person</span>
            </span>
            {!reason && <ChevronRight size={20} aria-hidden="true" className="hidden shrink-0 text-stone sm:block" />}
          </>
        )
        return (
          <StaggerItem key={availability.departureId} as="li">
            {reason ? (
              <div className={cn(CARD_CLASSES, 'border-stone/15 opacity-60')}>{details}</div>
            ) : (
              <Pressable lift>
                <Link
                  href={`/trips/${tripSlug}/book?departure=${encodeURIComponent(availability.departureId)}`}
                  className={cn(
                    CARD_CLASSES,
                    'border-stone/15 shadow-soft transition-[border-color,box-shadow] duration-200 hover:border-sunset hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2'
                  )}
                >
                  {details}
                </Link>
              </Pressable>
            )}
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
