import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Badge from '@/components/ui/Badge'
import DepartureTable from '@/components/admin/DepartureTable'
import StatTile from '@/components/admin/StatTile'
import { requireAdmin } from '@/lib/auth/require-admin'
import { listTripsWithBookingCounts } from '@/lib/bookings/queries'
import { formatPaise } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false },
}

const ADMIN_LINKS = [
  { href: '/admin/trips', label: 'Manage trips' },
  { href: '/admin/terms', label: 'Terms templates' },
  { href: '/admin/users', label: 'Manage users' },
]

export default async function AdminDashboardPage() {
  await requireAdmin()
  const trips = await listTripsWithBookingCounts()

  const totalBookings = trips.reduce((sum, trip) => sum + trip.bookingsCount, 0)
  const awaitingReview = trips.reduce((sum, trip) => sum + trip.awaitingReviewCount, 0)
  const confirmedRevenue = trips.reduce((sum, trip) => sum + trip.confirmedRevenue, 0)

  return (
    <>
      <PageHeader label="Admin" title="Bookings overview" />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-10">
          <nav aria-label="Admin sections" className="flex flex-wrap gap-x-6 gap-y-2">
            {ADMIN_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <section aria-label="Key numbers" className="grid gap-4 sm:grid-cols-3">
            <StatTile label="Total bookings" value={String(totalBookings)} hint="All statuses" />
            <StatTile
              label="Awaiting review"
              value={String(awaitingReview)}
              hint="Payments submitted, not yet checked"
            />
            <StatTile
              label="Confirmed revenue"
              value={formatPaise(confirmedRevenue)}
              hint="Confirmed bookings, GST included"
            />
          </section>

          <section aria-labelledby="trips-heading" className="space-y-4">
            <h2 id="trips-heading" className="font-display text-2xl font-bold text-forest">
              Trips
            </h2>
            {trips.map((trip) => (
              <article key={trip.slug} className="space-y-4 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(26,36,33,0.08)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-forest">
                    <Link
                      href={`/admin/trips/${trip.slug}`}
                      className="hover:text-sunset-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                    >
                      {trip.title}
                    </Link>
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {trip.awaitingReviewCount > 0 && (
                      <Badge variant="sunset">{trip.awaitingReviewCount} awaiting review</Badge>
                    )}
                    <Link
                      href={`/admin/trips/${trip.slug}`}
                      className="text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                    >
                      Manage bookings
                    </Link>
                  </div>
                </div>
                <DepartureTable
                  departures={trip.departures}
                  caption={`Departures for ${trip.title}`}
                />
              </article>
            ))}
          </section>
        </Container>
      </div>
    </>
  )
}
