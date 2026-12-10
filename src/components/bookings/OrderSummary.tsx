import PriceBreakdown from '@/components/bookings/PriceBreakdown'
import TravellerAvatar from '@/components/travellers/TravellerAvatar'
import { travellerDisplayName } from '@/lib/forms/types'
import { formatDateTime } from '@/lib/format'
import type { Booking } from '@/types/booking'

interface OrderSummaryProps {
  booking: Booking
}

const SHORT_ID_LENGTH = 8

export default function OrderSummary({ booking }: OrderSummaryProps) {
  return (
    <div className="space-y-6 rounded-3xl bg-white p-5 shadow-lift sm:p-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-stone">
          Booking {booking.id.slice(0, SHORT_ID_LENGTH).toUpperCase()}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-forest">{booking.tripTitle}</h2>
        <p className="text-base text-stone sm:text-sm">{booking.departureLabel}</p>
        <p className="text-sm text-stone">Booked {formatDateTime(booking.createdAt)}</p>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-semibold text-forest">
          Travellers ({booking.travellersCount})
        </h3>
        <ol className="space-y-2">
          {booking.travellers.map((traveller) => {
            const name = travellerDisplayName(traveller.details)
            return (
              <li key={traveller.position} className="flex items-center gap-3 text-base text-forest">
                <TravellerAvatar name={name} size="sm" />
                <span className="min-w-0 truncate">{name}</span>
              </li>
            )
          })}
        </ol>
      </div>
      <PriceBreakdown pricing={booking} travellers={booking.travellersCount} />
    </div>
  )
}
