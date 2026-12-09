import Container from '@/components/layout/Container'
import TripsExplorer from '@/components/trips/TripsExplorer'
import { getAllTrips } from '@/lib/trips'

export const dynamic = 'force-dynamic'

export default async function TripsPage() {
  const trips = await getAllTrips()

  return (
    <>
      {/* Page header */}
      <div className="bg-forest pt-28 pb-12">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset mb-3">
            Safar
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-sand mb-3">
            All Trips
          </h1>
          <p className="text-sand/60 max-w-lg">
            Treks, weekend escapes, road trips, and backpacking adventures across India.
            Small batches. Big experiences.
          </p>
        </Container>
      </div>

      <div className="bg-sand py-12">
        <Container>
          <TripsExplorer trips={trips} />
        </Container>
      </div>
    </>
  )
}
