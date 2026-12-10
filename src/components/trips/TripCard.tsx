import Link from 'next/link'
import { Calendar, Clock, MapPin } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Pressable from '@/components/motion/Pressable'
import Badge from '@/components/ui/Badge'
import SafeImage from '@/components/ui/SafeImage'
import AvailabilityBadge from '@/components/trips/AvailabilityBadge'
import { difficultyLabel, formatShortDate, typeLabel } from '@/components/trips/tripLabels'
import { tripAvailability } from '@/lib/bookings/departures'
import { cn, formatPrice } from '@/lib/utils'

interface TripCardProps {
  trip: Trip
  /** Precomputed on the server so hydration can't disagree about "today". */
  availability?: ReturnType<typeof tripAvailability>
}

// Image-forward card: the photo zooms on hover and while pressed, which is the touch equivalent
export default function TripCard({ trip, availability }: TripCardProps) {
  const { state, nextDeparture } = availability ?? tripAvailability(trip)
  const completed = state === 'completed'

  return (
    <Pressable lift className="h-full">
      <Link
        href={`/trips/${trip.slug}`}
        className="group relative isolate flex aspect-4/5 h-full flex-col justify-between overflow-hidden rounded-3xl bg-forest p-4 shadow-soft transition-shadow duration-300 hover:shadow-lift focus-ring sm:p-5"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 transition-transform duration-700 ease-out-expo group-hover:scale-110 group-active:scale-110 motion-reduce:transform-none"
        >
          <SafeImage
            src={trip.heroImage}
            alt=""
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={cn(completed && 'grayscale brightness-90')}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/40 to-transparent"
        />

        <div className="flex flex-wrap items-start gap-2">
          <Badge variant="sunset">{typeLabel[trip.type]}</Badge>
          <Badge variant="default">{difficultyLabel[trip.difficulty]}</Badge>
          <AvailabilityBadge state={state} />
        </div>

        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-sm text-sand/85">
            <MapPin size={14} className="shrink-0 text-sunset" aria-hidden="true" />
            <span className="min-w-0 truncate">{trip.region}</span>
          </p>
          <h3 className="line-clamp-2 font-display text-xl font-bold leading-tight text-white wrap-break-word sm:text-2xl">
            {trip.title}
          </h3>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sand/85">
              <span className="flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {trip.durationDays}D
              </span>
              {(nextDeparture || completed) && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} aria-hidden="true" />
                  {nextDeparture ? formatShortDate(nextDeparture.startDate) : 'Completed'}
                </span>
              )}
            </p>
            <p className="shrink-0 rounded-full bg-white px-3.5 py-2 text-base font-bold leading-none text-forest shadow-soft">
              {formatPrice(trip.basePrice)}
              <span className="text-xs font-medium text-stone"> /person</span>
            </p>
          </div>
        </div>
      </Link>
    </Pressable>
  )
}
