import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Button from '@/components/ui/Button'
import AdminBookingCard from '@/components/admin/AdminBookingCard'
import GroupDiscountsEditor from '@/components/admin/GroupDiscountsEditor'
import { BOOKING_STATUS_LABELS } from '@/components/bookings/status'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getTripBookingConfig } from '@/lib/bookings/config'
import { getGroupDiscounts, listBookingsForTrip } from '@/lib/bookings/queries'
import { getTripForAdmin } from '@/lib/trips'
import { BOOKING_STATUSES, type BookingStatus } from '@/types/booking'

interface AdminTripPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ departure?: string | string[]; status?: string | string[] }>
}

export const metadata: Metadata = {
  title: 'Trip bookings',
  robots: { index: false },
}

const SELECT_CLASSES =
  'w-full rounded-2xl border border-stone/30 bg-white px-4 py-3 text-forest focus:outline-none focus:ring-2 focus:ring-sunset'

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

function isStatus(value: string | undefined): value is BookingStatus {
  return BOOKING_STATUSES.some((status) => status === value)
}

export default async function AdminTripPage({ params, searchParams }: AdminTripPageProps) {
  await requireAdmin()
  const { slug } = await params
  const query = await searchParams

  const trip = await getTripForAdmin(slug)
  if (!trip) notFound()

  const departureParam = firstValue(query.departure)
  const departureId = trip.dates.find((date) => date.id === departureParam)?.id
  const statusParam = firstValue(query.status)
  const status = isStatus(statusParam) ? statusParam : undefined

  const [bookings, config, tiers] = await Promise.all([
    listBookingsForTrip(slug, departureId),
    getTripBookingConfig(slug),
    getGroupDiscounts(slug),
  ])

  // Submitted payments need a decision first; the rest keep newest-first order.
  const visible = bookings
    .filter((booking) => !status || booking.status === status)
    .sort((a, b) => Number(b.status === 'payment_submitted') - Number(a.status === 'payment_submitted'))

  return (
    <>
      <PageHeader label="Admin" title={trip.title} />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/admin/trips"
              className="text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
            >
              Back to trips
            </Link>
            <Button href={`/admin/trips/${slug}/edit`} variant="outline" size="sm">
              Edit trip
            </Button>
          </div>

          <section aria-labelledby="bookings-heading" className="space-y-5">
            <h2 id="bookings-heading" className="font-display text-2xl font-bold text-forest">
              Bookings
            </h2>

            <form method="get" className="grid items-end gap-4 rounded-3xl bg-white p-5 sm:grid-cols-[1fr_1fr_auto]">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="filter-departure" className="text-sm font-semibold text-forest">
                  Departure
                </label>
                <select id="filter-departure" name="departure" defaultValue={departureId ?? ''} className={SELECT_CLASSES}>
                  <option value="">All departures</option>
                  {trip.dates.map((date) => (
                    <option key={date.id} value={date.id}>
                      {date.startDate} to {date.endDate}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="filter-status" className="text-sm font-semibold text-forest">
                  Status
                </label>
                <select id="filter-status" name="status" defaultValue={status ?? ''} className={SELECT_CLASSES}>
                  <option value="">All statuses</option>
                  {BOOKING_STATUSES.map((value) => (
                    <option key={value} value={value}>
                      {BOOKING_STATUS_LABELS[value]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="md">
                  Apply
                </Button>
                <Button href={`/admin/trips/${slug}`} variant="ghost" size="md">
                  Reset
                </Button>
              </div>
            </form>

            <p className="text-sm text-stone">
              Showing {visible.length} of {bookings.length} bookings. Submitted payments are listed first.
            </p>

            {visible.length === 0 ? (
              <div className="rounded-3xl bg-white p-8 text-center text-stone">
                No bookings match these filters.
              </div>
            ) : (
              <ul className="space-y-3">
                {visible.map((booking) => (
                  <li key={booking.id}>
                    <AdminBookingCard booking={booking} config={config} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="discounts-heading" className="space-y-4">
            <div>
              <h2 id="discounts-heading" className="font-display text-2xl font-bold text-forest">
                Group discounts
              </h2>
              <p className="text-sm text-stone">
                Travellers get the highest percentage whose minimum they reach. Leave the list empty for no group offer.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-5 sm:p-6">
              <GroupDiscountsEditor tripSlug={slug} tiers={tiers} />
            </div>
          </section>
        </Container>
      </div>
    </>
  )
}
