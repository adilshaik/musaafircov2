import type { Metadata } from 'next'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AdminEmpty from '@/components/admin/AdminEmpty'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import SectionCard from '@/components/admin/SectionCard'
import { STAGGER_ITEM } from '@/components/admin/tableKit'
import DepartureTable from '@/components/admin/DepartureTable'
import StatTile from '@/components/admin/StatTile'
import { requireAdmin } from '@/lib/auth/require-admin'
import { listTripsWithBookingCounts } from '@/lib/bookings/queries'
import { paiseToRupees } from '@/lib/bookings/pricing'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false },
}

export default async function AdminDashboardPage() {
  await requireAdmin()
  const trips = await listTripsWithBookingCounts()

  const totalBookings = trips.reduce((sum, trip) => sum + trip.bookingsCount, 0)
  const awaitingReview = trips.reduce((sum, trip) => sum + trip.awaitingReviewCount, 0)
  const confirmedRevenue = trips.reduce((sum, trip) => sum + trip.confirmedRevenue, 0)

  const revenueDecimals = confirmedRevenue % 100 === 0 ? 0 : 2

  return (
    <>
      <AdminPageHeader title="Bookings overview" />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className={STAGGER_ITEM}>
          <StatTile label="Total bookings" value={totalBookings} hint="All statuses" />
        </div>
        <div className={STAGGER_ITEM}>
          <StatTile label="Awaiting review" value={awaitingReview} hint="Payments submitted, not yet checked" />
        </div>
        <div className={STAGGER_ITEM}>
          <StatTile
            label="Confirmed revenue"
            value={paiseToRupees(confirmedRevenue)}
            prefix="₹"
            decimals={revenueDecimals}
            hint="Confirmed bookings, GST included"
          />
        </div>
      </div>

      <section aria-labelledby="trips-heading" className="space-y-4">
        <h2 id="trips-heading" className="font-display text-2xl font-bold text-forest">
          Trips
        </h2>
        {trips.length === 0 ? (
          <AdminEmpty>No trips yet. Create one from the Trips tab.</AdminEmpty>
        ) : (
          <div className="space-y-4">
            {trips.map((trip) => (
              <div key={trip.slug} className={STAGGER_ITEM}>
                <SectionCard className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 space-y-2">
                      <h3 className="break-words font-display text-xl font-bold text-forest">
                        <Link
                          href={`/admin/trips/${trip.slug}`}
                          className="rounded hover:text-sunset-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                        >
                          {trip.title}
                        </Link>
                      </h3>
                      {trip.awaitingReviewCount > 0 && (
                        <Badge variant="sunset">{trip.awaitingReviewCount} awaiting review</Badge>
                      )}
                    </div>
                    <Button
                      href={`/admin/trips/${trip.slug}`}
                      variant="outline"
                      size="sm"
                      className="max-sm:w-full"
                      aria-label={`Manage bookings for ${trip.title}`}
                    >
                      Manage bookings
                    </Button>
                  </div>
                  <DepartureTable departures={trip.departures} caption={`Departures for ${trip.title}`} />
                </SectionCard>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
