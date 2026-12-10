import type { Trip } from '@/types/trip'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import { ArrowRight } from 'lucide-react'
import { tripAvailability } from '@/lib/bookings/departures'
import TripCard from '@/components/trips/TripCard'
import SectionHeading from '@/components/home/SectionHeading'
import ResponsiveRail from '@/components/home/ResponsiveRail'

interface FeaturedTripsProps {
  trips: Trip[]
}

export default function FeaturedTrips({ trips }: FeaturedTripsProps) {
  return (
    <section id="trips" className="bg-sand py-section">
      <Container>
        <SectionHeading
          label="Safar"
          title="Upcoming trips you’ll want to join"
          description="Small groups, certified leaders and honest prices. Pick a batch and we handle the rest."
        />

        {trips.length === 0 ? (
          <p className="rounded-3xl bg-white p-8 text-center text-base text-stone shadow-soft">
            New batches are being planned. Check back soon or message us to hear first.
          </p>
        ) : (
          <ResponsiveRail
            label="Upcoming trips"
            columnsClassName="lg:grid-cols-3 xl:grid-cols-4"
          >
            {trips.map((trip, i) => (
              <Reveal key={trip.slug} delay={(i % 4) * 0.08} className="h-full">
                <TripCard trip={trip} availability={tripAvailability(trip)} />
              </Reveal>
            ))}
          </ResponsiveRail>
        )}

        <div className="mt-8 flex justify-center">
          <Button
            href="/trips"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            trailingIcon={<ArrowRight size={18} aria-hidden="true" />}
          >
            View all trips
          </Button>
        </div>
      </Container>
    </section>
  )
}
