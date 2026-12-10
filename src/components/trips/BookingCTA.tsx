import type { Trip } from '@/types/trip'
import BookingAction, { type BookingActionState } from '@/components/trips/BookingAction'
import DepartureList from '@/components/trips/DepartureList'
import MobileBookingDock from '@/components/trips/MobileBookingDock'
import WhatsAppLink from '@/components/trips/WhatsAppLink'
import { isBookable, type tripAvailability } from '@/lib/bookings/departures'
import { formatPrice } from '@/lib/utils'

interface BookingCTAProps {
  trip: Trip
  availability: ReturnType<typeof tripAvailability>
}

export default function BookingCTA({ trip, availability }: BookingCTAProps) {
  const { state } = availability
  const bookableCount = trip.dates.filter((date) => isBookable(date)).length
  const closedState: BookingActionState | null =
    state !== 'open' ? state : bookableCount === 0 ? 'soon' : null

  return (
    <>
      <div className="sticky top-24 hidden lg:block">
        <div className="space-y-5 rounded-3xl bg-white p-6 shadow-lift ring-1 ring-forest/5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone">Starting from</p>
            <p className="mt-1 font-accent text-5xl text-forest">
              {formatPrice(trip.basePrice)}
              <span className="ml-1 font-sans text-sm font-normal text-stone">/person</span>
            </p>
          </div>

          {closedState === null ? (
            <DepartureList trip={trip} variant="compact" />
          ) : (
            <BookingAction state={closedState} />
          )}
          <WhatsAppLink waitlist={state === 'full'} />
        </div>
      </div>

      <MobileBookingDock trip={trip} state={state} />
    </>
  )
}
