import Image from 'next/image'
import { Clock, MapPin } from 'lucide-react'
import type { Trip } from '@/types/trip'
import { formatPrice } from '@/lib/utils'

interface BookingSummaryProps {
  trip: Trip
}

export default function BookingSummary({ trip }: BookingSummaryProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_rgba(26,36,33,0.12)]">
      <div className="relative aspect-video">
        <Image
          src={trip.heroImage}
          alt={trip.title}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 380px, 100vw"
        />
      </div>
      <div className="space-y-3 p-6">
        <h2 className="font-display text-2xl font-bold text-forest">{trip.title}</h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" />
            {trip.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" />
            {trip.durationDays} days
          </span>
        </div>
        <p className="text-xs uppercase tracking-wider text-stone">Starting from</p>
        <p className="font-accent text-3xl text-forest">
          {formatPrice(trip.basePrice)}
          <span className="ml-1 font-sans text-sm font-normal text-stone">/person</span>
        </p>
      </div>
    </div>
  )
}
