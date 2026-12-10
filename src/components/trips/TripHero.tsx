import { MapPin } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Container from '@/components/layout/Container'
import Parallax from '@/components/motion/Parallax'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'
import Badge from '@/components/ui/Badge'
import SafeImage from '@/components/ui/SafeImage'
import AvailabilityBadge from '@/components/trips/AvailabilityBadge'
import TripQuickFacts from '@/components/trips/TripQuickFacts'
import { difficultyLabel, typeLabel } from '@/components/trips/tripLabels'
import type { tripAvailability } from '@/lib/bookings/departures'

interface TripHeroProps {
  trip: Trip
  availability: ReturnType<typeof tripAvailability>
  /** Off for the admin preview, where draft seat counts would read as fully booked. */
  showAvailability?: boolean
  /** h2 when the page already has its own h1, e.g. the admin preview. */
  headingLevel?: 'h1' | 'h2'
}

export default function TripHero({ trip, availability, showAvailability = true, headingLevel = 'h1' }: TripHeroProps) {
  return (
    <header className="relative isolate flex min-h-136 h-[85svh] max-h-240 flex-col justify-end overflow-hidden bg-forest">
      <div className="absolute inset-0 -z-10">
        <Parallax className="h-full w-full" speed={0.1}>
          <SafeImage src={trip.heroImage} alt={trip.title} priority sizes="100vw" />
        </Parallax>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/55 to-forest/10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-forest/70 to-transparent" />

      <Container className="pt-32 pb-6 sm:pb-8 lg:pb-10">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="sunset">{typeLabel[trip.type]}</Badge>
            <Badge variant="forest">{difficultyLabel[trip.difficulty]}</Badge>
            {showAvailability && <AvailabilityBadge state={availability.state} />}
          </div>
        </Reveal>

        <SplitText
          as={headingLevel}
          text={trip.title}
          immediate
          delay={0.15}
          className="max-w-4xl font-display text-fluid-h1 font-bold text-white"
        />

        <Reveal variant="up" delay={0.4}>
          <p className="mt-3 flex items-start gap-2 text-base text-sand/85 sm:text-lg">
            <MapPin size={18} className="mt-1 shrink-0 text-sunset" aria-hidden="true" />
            <span className="min-w-0 wrap-break-word">{trip.location}</span>
          </p>
        </Reveal>

        <div className="mt-6 sm:mt-8">
          <TripQuickFacts trip={trip} availability={availability} />
        </div>
      </Container>
    </header>
  )
}
