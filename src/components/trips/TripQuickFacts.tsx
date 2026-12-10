import { Calendar, Clock, IndianRupee, Mountain } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import { difficultyLabel, formatFullDate } from '@/components/trips/tripLabels'
import type { tripAvailability } from '@/lib/bookings/departures'
import { formatPrice } from '@/lib/utils'

interface TripQuickFactsProps {
  trip: Trip
  availability: ReturnType<typeof tripAvailability>
}

const UNDATED_LABELS = { open: 'TBA', full: 'Fully booked', ongoing: 'In progress', completed: 'Completed' }

// Glass chips that float over the hero image
export default function TripQuickFacts({ trip, availability }: TripQuickFactsProps) {
  const { state, nextDeparture } = availability

  const facts = [
    { icon: Clock, label: 'Duration', value: `${trip.durationDays} days` },
    { icon: IndianRupee, label: 'From', value: formatPrice(trip.basePrice) },
    { icon: Mountain, label: 'Difficulty', value: difficultyLabel[trip.difficulty] },
    {
      icon: Calendar,
      label: 'Next batch',
      value: nextDeparture
        ? formatFullDate(nextDeparture.startDate)
        : UNDATED_LABELS[state],
    },
  ]

  return (
    <Stagger as="ul" delay={0.5} className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {facts.map((fact) => (
        <StaggerItem key={fact.label} as="li" variant="scale">
          <div className="glass-dark h-full rounded-2xl p-3.5 ring-1 ring-inset ring-white/15 sm:p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sand/75">
              <fact.icon size={14} className="text-sunset" aria-hidden="true" />
              {fact.label}
            </p>
            <p className="mt-1 text-base font-semibold text-white sm:text-lg">{fact.value}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  )
}
