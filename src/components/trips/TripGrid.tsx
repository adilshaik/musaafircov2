'use client'

import { Compass } from 'lucide-react'
import { AnimatePresence, m } from 'framer-motion'
import type { Trip } from '@/types/trip'
import Button from '@/components/ui/Button'
import TripCard from '@/components/trips/TripCard'
import type { tripAvailability } from '@/lib/bookings/departures'

const STAGGER_STEP = 0.06
const STAGGER_CAP = 6
const CARD_SPRING = { type: 'spring', stiffness: 260, damping: 28 } as const

interface TripGridProps {
  trips: Trip[]
  /** Computed on the server, keyed by slug. */
  availability: Record<string, ReturnType<typeof tripAvailability>>
  onReset: () => void
}

export default function TripGrid({ trips, availability, onReset }: TripGridProps) {
  if (trips.length === 0) {
    return (
      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center shadow-soft"
      >
        <span className="mb-5 flex size-16 items-center justify-center rounded-full bg-sunset/10 text-sunset-dark">
          <Compass size={30} aria-hidden="true" />
        </span>
        <p className="font-display text-fluid-h3 font-bold text-forest">No trips match yet</p>
        <p className="mt-2 mb-6 max-w-sm text-base text-stone">
          Loosen a filter or search for a different place and the trails will reappear.
        </p>
        <Button variant="outline" onClick={onReset}>
          Clear all filters
        </Button>
      </m.div>
    )
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {trips.map((trip, index) => (
          <m.li
            key={trip.slug}
            layout
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { ...CARD_SPRING, delay: Math.min(index, STAGGER_CAP) * STAGGER_STEP },
            }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            transition={CARD_SPRING}
          >
            <TripCard trip={trip} availability={availability[trip.slug]} />
          </m.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
