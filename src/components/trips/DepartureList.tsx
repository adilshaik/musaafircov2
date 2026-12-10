import Link from 'next/link'
import { CalendarDays, ChevronRight, MessageCircle } from 'lucide-react'
import type { Trip, TripDate } from '@/types/trip'
import Pressable from '@/components/motion/Pressable'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SeatMeter from '@/components/bookings/SeatMeter'
import { WHATSAPP_HREF } from '@/components/trips/WhatsAppLink'
import { departureState, formatDepartureLabel, isBookable, isDepartureCompleted } from '@/lib/bookings/departures'
import { cn, formatPrice } from '@/lib/utils'

/** Seat counts at or below this are shown as urgency. */
export const LOW_SEATS_THRESHOLD = 5

interface DepartureListProps {
  trip: Pick<Trip, 'slug' | 'basePrice' | 'dates'>
  /** Compact lists only the bookable batches, in a tight layout for the sticky card. */
  variant?: 'full' | 'compact'
}

export function bookingHref(slug: string, departureId: string): string {
  return `/trips/${slug}/book?departure=${encodeURIComponent(departureId)}`
}

function seatsLabel(slotsLeft: number): string {
  if (slotsLeft <= 0) return 'Fully booked'
  const noun = slotsLeft === 1 ? 'seat' : 'seats'
  return slotsLeft <= LOW_SEATS_THRESHOLD ? `Only ${slotsLeft} ${noun} left` : `${slotsLeft} ${noun} left`
}

function upcomingDepartures(dates: TripDate[]): TripDate[] {
  return dates
    .filter((date) => !isDepartureCompleted(date.endDate))
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
}

const ROW_CLASSES = 'rounded-3xl border-2 border-stone/15 bg-white'

// Upcoming batches of a trip; each open row goes straight into the booking form for that batch
export default function DepartureList({ trip, variant = 'full' }: DepartureListProps) {
  const compact = variant === 'compact'
  const upcoming = upcomingDepartures(trip.dates)

  if (trip.dates.length === 0) {
    return <p className="text-stone">No upcoming batches yet. Ask us on WhatsApp.</p>
  }

  if (upcoming.length === 0) {
    return (
      <div className="space-y-2">
        <p className="font-semibold text-forest">Trip completed</p>
        <Link
          href="/trips"
          className="flex min-h-11 items-center text-sm font-semibold text-forest underline focus-ring"
        >
          See upcoming trips
        </Link>
      </div>
    )
  }

  const rows = compact ? upcoming.filter((date) => isBookable(date)) : upcoming

  return (
    <Stagger as="ul" stagger={0.07} className={compact ? 'space-y-2' : 'space-y-3'}>
      {rows.map((date) => {
        const state = departureState(date)
        const full = state === 'full'
        const canBook = isBookable(date)
        const status = state === 'ongoing' ? 'In progress' : seatsLabel(date.slotsLeft)
        const low = date.slotsLeft <= LOW_SEATS_THRESHOLD
        const price = date.priceOverride ?? trip.basePrice
        const filled = date.slotsTotal > 0 ? (date.slotsTotal - date.slotsLeft) / date.slotsTotal : 1
        
        const details = (
          <>
            <span className="min-w-0 flex-1 space-y-1.5">
              <span className="flex items-center gap-2 font-semibold text-forest">
                {!compact && (
                  <CalendarDays size={18} aria-hidden="true" className="shrink-0 text-sunset-dark" />
                )}
                <span className={compact ? 'text-sm' : 'text-base'}>{formatDepartureLabel(date)}</span>
              </span>
              <span className={cn('block text-sm', !canBook || low ? 'font-semibold text-sunset-dark' : 'text-stone')}>
                {status}
              </span>
              {canBook && <SeatMeter filled={filled} low={low} />}
            </span>
            <span className="flex shrink-0 flex-col items-end gap-0.5 text-right">
              <span className={cn('font-accent leading-none text-forest', compact ? 'text-xl' : 'text-2xl')}>
                {formatPrice(price)}
              </span>
              <span className="text-xs text-stone">per person</span>
            </span>
          </>
        )

        const action = (
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-sunset px-5 text-sm font-semibold text-white',
              compact ? 'w-full' : 'w-full sm:w-auto'
            )}
          >
            {compact ? 'Book' : 'Book this batch'}
            <ChevronRight size={16} />
          </span>
        )

        return (
          <StaggerItem key={date.id} as="li">
            {canBook ? (
              <Pressable lift={!compact}>
                <Link
                  href={bookingHref(trip.slug, date.id)}
                  aria-label={`Book ${formatDepartureLabel(date)}, ${status}, ${formatPrice(price)} per person`}
                  className={cn(
                    ROW_CLASSES,
                    'flex min-h-14 gap-x-4 gap-y-3 shadow-soft transition-[border-color,box-shadow] duration-200 hover:border-sunset hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2',
                    compact ? 'flex-col p-3' : 'flex-col p-4 sm:flex-row sm:items-center sm:p-5'
                  )}
                >
                  <span className="flex min-w-0 flex-1 items-start justify-between gap-3">{details}</span>
                  {action}
                </Link>
              </Pressable>
            ) : (
              <div
                className={cn(
                  ROW_CLASSES,
                  'flex min-h-14 flex-col gap-3',
                  compact ? 'p-3' : 'p-4 sm:p-5',
                  !canBook && 'opacity-80'
                )}
              >
                <div className="flex items-start justify-between gap-3">{details}</div>
                {full && (
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-green-700 underline focus-ring"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    Join the waitlist on WhatsApp
                  </a>
                )}
              </div>
            )}
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
