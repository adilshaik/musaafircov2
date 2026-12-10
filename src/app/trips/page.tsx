import type { Metadata } from 'next'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import TripsExplorer from '@/components/trips/TripsExplorer'
import { tripAvailability } from '@/lib/bookings/departures'
import { getAllTrips } from '@/lib/trips'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'All Trips',
  description:
    'Treks, weekend escapes, road trips and backpacking adventures across India. Small batches, big experiences.',
}

const MAX_SEARCH_LENGTH = 80

export default async function TripsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string | string[] }>
}) {
  const { search } = await searchParams
  const initialSearch = (Array.isArray(search) ? search[0] : search)?.trim().slice(0, MAX_SEARCH_LENGTH) ?? ''
  const trips = await getAllTrips()
  const availability = Object.fromEntries(trips.map((trip) => [trip.slug, tripAvailability(trip)]))

  return (
    <>
      <PageHeader
        label="Safar"
        title="All Trips"
        description="Treks, weekend escapes, road trips, and backpacking adventures across India. Small batches. Big experiences."
      />
      <div className="bg-sand pt-6 pb-section md:pt-10">
        <Container>
          <TripsExplorer trips={trips} availability={availability} initialSearch={initialSearch} />
        </Container>
      </div>
    </>
  )
}
