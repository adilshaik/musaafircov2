import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Pencil } from 'lucide-react'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import AdminEmpty from '@/components/admin/AdminEmpty'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import SectionCard from '@/components/admin/SectionCard'
import { STAGGER_ITEM } from '@/components/admin/tableKit'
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
      <AdminPageHeader
        title={trip.title}
        backHref="/admin/trips"
        backLabel="Back to trips"
        actions={
          <Button
            href={`/admin/trips/${slug}/edit`}
            variant="outline"
            size="sm"
            leadingIcon={<Pencil size={16} aria-hidden="true" />}
          >
            Edit trip
          </Button>
        }
      />

      <section aria-labelledby="bookings-heading" className="space-y-5">
        <h2 id="bookings-heading" className="font-display text-2xl font-bold text-forest">
          Bookings
        </h2>

        <SectionCard>
          <form method="get" className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
            <Select label="Departure" id="filter-departure" name="departure" defaultValue={departureId ?? ''}>
              <option value="">All departures</option>
              {trip.dates.map((date) => (
                <option key={date.id} value={date.id}>
                  {date.startDate} to {date.endDate}
                </option>
              ))}
            </Select>
            <Select label="Status" id="filter-status" name="status" defaultValue={status ?? ''}>
              <option value="">All statuses</option>
              {BOOKING_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {BOOKING_STATUS_LABELS[value]}
                </option>
              ))}
            </Select>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <Button type="submit">Apply</Button>
              <Button href={`/admin/trips/${slug}`} variant="ghost">
                Reset
              </Button>
            </div>
          </form>
        </SectionCard>

        <p className="text-sm text-stone" role="status">
          Showing {visible.length} of {bookings.length} bookings. Submitted payments are listed first.
        </p>

        {visible.length === 0 ? (
          <AdminEmpty>No bookings match these filters.</AdminEmpty>
        ) : (
          <ul className="space-y-3">
            {visible.map((booking) => (
              <li key={booking.id} className={STAGGER_ITEM}>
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
        <SectionCard>
          <GroupDiscountsEditor tripSlug={slug} tiers={tiers} />
        </SectionCard>
      </section>
    </>
  )
}
