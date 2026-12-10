import { ChevronDown } from 'lucide-react'
import BookingReviewActions from '@/components/admin/BookingReviewActions'
import BookingStatusBadge from '@/components/bookings/BookingStatusBadge'
import PriceBreakdown from '@/components/bookings/PriceBreakdown'
import FieldValueList from '@/components/forms/FieldValueList'
import { formatDateTime, formatPaise } from '@/lib/format'
import { travellerDisplayName, type BookingFormConfig } from '@/lib/forms/types'
import type { Booking } from '@/types/booking'

interface AdminBookingCardProps {
  booking: Booking
  config: Pick<BookingFormConfig, 'travellerFields' | 'tripFields'>
}

interface TimelineEntry {
  label: string
  value: string | null
}

export default function AdminBookingCard({ booking, config }: AdminBookingCardProps) {
  const timeline: TimelineEntry[] = [
    { label: 'Booked', value: formatDateTime(booking.createdAt) },
    { label: 'Terms accepted', value: formatDateTime(booking.termsAcceptedAt) },
    { label: 'Payment submitted', value: booking.paymentSubmittedAt && formatDateTime(booking.paymentSubmittedAt) },
    { label: 'Reviewed', value: booking.reviewedAt && formatDateTime(booking.reviewedAt) },
  ]

  return (
    <details className="group rounded-3xl bg-white shadow-soft">
      <summary className="flex min-h-14 cursor-pointer list-none flex-wrap items-center justify-between gap-3 rounded-3xl p-5 transition-colors active:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block truncate font-semibold text-forest">{booking.user.name || booking.user.email}</span>
          <span className="block text-sm text-stone">
            {booking.departureLabel} · {booking.travellersCount}{' '}
            {booking.travellersCount === 1 ? 'traveller' : 'travellers'} · {formatPaise(booking.total)}
          </span>
        </span>
        <span className="flex items-center gap-3">
          <BookingStatusBadge status={booking.status} holdExpired={booking.holdExpired} />
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="text-stone transition-transform duration-200 group-open:rotate-180"
          />
          <span className="sr-only">Show details</span>
        </span>
      </summary>

      <div className="animate-fade-in-up space-y-6 border-t border-stone/10 p-5">
        <section aria-label="Customer">
          <h3 className="mb-2 text-sm font-semibold text-forest">Booked by</h3>
          <p className="text-sm text-stone">
            {booking.user.name} · <a href={`mailto:${booking.user.email}`} className="underline">{booking.user.email}</a>
          </p>
        </section>

        <section aria-label="Travellers" className="space-y-4">
          <h3 className="text-sm font-semibold text-forest">Travellers</h3>
          {booking.travellers.map((traveller) => (
            <div key={traveller.position} className="space-y-3 rounded-2xl bg-sand p-4">
              <p className="font-semibold text-forest">
                {traveller.position + 1}. {travellerDisplayName(traveller.details)}
              </p>
              <FieldValueList fields={config.travellerFields} values={traveller.details} />
            </div>
          ))}
        </section>

        {config.tripFields.length > 0 && (
          <section aria-label="Trip answers" className="space-y-3">
            <h3 className="text-sm font-semibold text-forest">Trip answers</h3>
            <FieldValueList fields={config.tripFields} values={booking.tripAnswers} />
          </section>
        )}

        <section aria-label="Payment" className="space-y-3">
          <h3 className="text-sm font-semibold text-forest">Payment</h3>
          <PriceBreakdown pricing={booking} travellers={booking.travellersCount} />
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-stone">Transaction ID</dt>
              <dd className="break-all font-semibold text-forest">{booking.transactionId ?? '—'}</dd>
            </div>
            {timeline.map((entry) => (
              <div key={entry.label}>
                <dt className="text-xs text-stone">{entry.label}</dt>
                <dd className="font-semibold text-forest">{entry.value ?? '—'}</dd>
              </div>
            ))}
            {booking.adminNote && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-stone">Admin note</dt>
                <dd className="font-semibold text-forest">{booking.adminNote}</dd>
              </div>
            )}
          </dl>
        </section>

        {booking.status === 'payment_submitted' && <BookingReviewActions bookingId={booking.id} />}
      </div>
    </details>
  )
}
