import type { Metadata } from 'next'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import BookingStatusBadge from '@/components/bookings/BookingStatusBadge'
import ReviewForm from '@/components/reviews/ReviewForm'
import StarRating from '@/components/reviews/StarRating'
import { requireUser } from '@/lib/auth/require-user'
import { listBookingsForUser } from '@/lib/bookings/queries'
import { formatDateTime, formatPaise } from '@/lib/format'
import { travellerDisplayName } from '@/lib/forms/types'

export const metadata: Metadata = {
  title: 'My bookings',
  robots: { index: false },
}

export default async function BookingsPage() {
  const user = await requireUser('/bookings')
  const bookings = await listBookingsForUser(user.id)

  return (
    <>
      <PageHeader label="Safar" title="My bookings" />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow>
          {bookings.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center">
              <h2 className="font-display text-2xl font-bold text-forest">No bookings yet</h2>
              <p className="mt-2 text-stone">When you book a trip, it will show up here.</p>
              <Button href="/trips" className="mt-6">
                Explore trips
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {bookings.map((booking) => {
                const payable = booking.status === 'pending_payment' && !booking.holdExpired
                const reviewable = booking.status === 'confirmed' && booking.departureCompleted
                return (
                  <li
                    key={booking.id}
                    className="space-y-4 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(26,36,33,0.08)] sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="font-display text-xl font-bold text-forest">{booking.tripTitle}</h2>
                        <p className="text-sm text-stone">{booking.departureLabel}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {booking.departureCompleted && <Badge variant="stone">Trip completed</Badge>}
                        <BookingStatusBadge status={booking.status} holdExpired={booking.holdExpired} />
                      </div>
                    </div>
                    <dl className="grid gap-3 text-sm sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-stone">
                          Travellers ({booking.travellersCount})
                        </dt>
                        <dd className="font-semibold text-forest">
                          {booking.travellers.map((t) => travellerDisplayName(t.details)).join(', ')}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-stone">Total</dt>
                        <dd className="font-semibold text-forest">{formatPaise(booking.total)}</dd>
                      </div>
                    </dl>
                    {reviewable && (
                      booking.review ? (
                        <div className="space-y-2 rounded-2xl bg-sand p-4">
                          <p className="text-sm font-semibold text-forest">Thanks for your review!</p>
                          <StarRating rating={booking.review.rating} size={16} />
                          {booking.review.body && (
                            <p className="whitespace-pre-line break-words text-sm text-stone">{booking.review.body}</p>
                          )}
                        </div>
                      ) : (
                        <ReviewForm bookingId={booking.id} />
                      )
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-stone">Booked {formatDateTime(booking.createdAt)}</p>
                      {payable ? (
                        <Button href={`/bookings/${booking.id}/checkout`} size="sm">
                          Complete payment
                        </Button>
                      ) : (
                        <Button href={`/bookings/${booking.id}/checkout`} size="sm" variant="outline">
                          View details
                        </Button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Container>
      </div>
    </>
  )
}
