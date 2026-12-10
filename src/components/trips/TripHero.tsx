import { MapPin } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Badge from '@/components/ui/Badge'
import SafeImage from '@/components/ui/SafeImage'
import AvailabilityBadge from '@/components/trips/AvailabilityBadge'
import { tripAvailability } from '@/lib/bookings/departures'

const typeLabel: Record<Trip['type'], string> = {
  trek: 'Trek',
  weekend: 'Weekend',
  backpacking: 'Backpacking',
  roadtrip: 'Road Trip',
}

interface TripHeroProps {
  trip: Trip
  /** Off for the admin preview, where draft seat counts would read as fully booked. */
  showAvailability?: boolean
}

export default function TripHero({ trip, showAvailability = true }: TripHeroProps) {
  const { state } = tripAvailability(trip)

  return (
    <div className="relative h-[55vh] min-h-100 md:h-[70vh] overflow-hidden">
      <SafeImage src={trip.heroImage} alt={trip.title} priority sizes="100vw" />
      <div className="absolute inset-0 bg-linear-to-t from-forest/90 via-forest/30 to-transparent" />

      <div className="absolute bottom-0 left-0 w-full p-6 md:p-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-2 mb-4">
            <Badge variant="sunset">{typeLabel[trip.type]}</Badge>
            <Badge variant="forest" className="capitalize">{trip.difficulty}</Badge>
            {showAvailability && <AvailabilityBadge state={state} />}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3 leading-tight wrap-break-word">
            {trip.title}
          </h1>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <MapPin size={14} />
            <span className="min-w-0 wrap-break-word">{trip.location}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
