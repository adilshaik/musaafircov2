import PriceBreakdown from '@/components/bookings/PriceBreakdown'
import { travellerDisplayName } from '@/lib/forms/types'
import { formatDateTime } from '@/lib/format'
import type { Booking } from '@/types/booking'

interface OrderSummaryProps {
  booking: Booking
}

const SHORT_ID_LENGTH = 8

export default function OrderSummary({ booking }: OrderSummaryProps) {
  return (
    <div className="space-y-5 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.12)]">
      <div>
        <p className="text-xs uppercase tracking-wider text-stone">
          Booking {booking.id.slice(0, SHORT_ID_LENGTH).toUpperCase()}
        </p>
        <h2 className="font-display text-2xl font-bold text-forest">{booking.tripTitle}</h2>
        <p className="text-sm text-stone">{booking.departureLabel}</p>
        <p className="text-xs text-stone">Booked {formatDateTime(booking.createdAt)}</p>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-forest">
          Travellers ({booking.travellersCount})
        </h3>
        <ol className="list-inside list-decimal space-y-1 text-sm text-stone">
          {booking.travellers.map((traveller) => (
            <li key={traveller.position}>{travellerDisplayName(traveller.details)}</li>
          ))}
        </ol>
      </div>
      <PriceBreakdown pricing={booking} travellers={booking.travellersCount} />
    </div>
  )
}
