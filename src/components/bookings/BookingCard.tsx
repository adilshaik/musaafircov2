import { CalendarDays, Users } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import BookingStatusBadge from '@/components/bookings/BookingStatusBadge'
import ReviewForm from '@/components/reviews/ReviewForm'
import StarRating from '@/components/reviews/StarRating'
import { formatDateTime, formatPaise } from '@/lib/format'
import { travellerDisplayName } from '@/lib/forms/types'
import type { Booking } from '@/types/booking'

interface BookingCardProps {
  booking: Booking
}

export default function BookingCard({ booking }: BookingCardProps) {
  const payable = booking.status === 'pending_payment' && !booking.holdExpired
  const reviewable = booking.status === 'confirmed' && booking.departureCompleted

  return (
    <article className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <BookingStatusBadge status={booking.status} holdExpired={booking.holdExpired} />
        {booking.departureCompleted && <Badge variant="stone">Trip completed</Badge>}
      </div>

      <div>
        <h2 className="font-display text-xl font-bold text-forest sm:text-2xl">{booking.tripTitle}</h2>
        <p className="mt-1 flex items-center gap-2 text-base text-stone sm:text-sm">
          <CalendarDays size={16} aria-hidden="true" className="shrink-0" />
          {booking.departureLabel}
        </p>
      </div>

      <dl className="grid gap-4 rounded-2xl bg-sand p-4 sm:grid-cols-3">
        <div className="min-w-0 sm:col-span-2">
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone">
            <Users size={14} aria-hidden="true" />
            Travellers ({booking.travellersCount})
          </dt>
          <dd className="mt-1 text-base font-semibold text-forest">
            {booking.travellers.map((t) => travellerDisplayName(t.details)).join(', ')}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-stone">Total</dt>
          <dd className="font-accent text-3xl leading-tight text-forest">{formatPaise(booking.total)}</dd>
        </div>
      </dl>

      {reviewable &&
        (booking.review ? (
          <div className="space-y-2 rounded-2xl bg-sand p-4">
            <p className="text-sm font-semibold text-forest">Thanks for your review!</p>
            <StarRating rating={booking.review.rating} size={18} />
            {booking.review.body && (
              <p className="whitespace-pre-line break-words text-base text-stone sm:text-sm">{booking.review.body}</p>
            )}
          </div>
        ) : (
          <ReviewForm bookingId={booking.id} />
        ))}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone">Booked {formatDateTime(booking.createdAt)}</p>
        <Button
          href={`/bookings/${booking.id}/checkout`}
          variant={payable ? 'primary' : 'outline'}
          fullWidth
          className="sm:w-auto"
        >
          {payable ? 'Complete payment' : 'View details'}
        </Button>
      </div>
    </article>
  )
}
