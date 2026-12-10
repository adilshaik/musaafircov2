import { Backpack, ShieldCheck } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Container from '@/components/layout/Container'
import Accordion from '@/components/ui/Accordion'
import BookingCTA from '@/components/trips/BookingCTA'
import InclusionsExclusions from '@/components/trips/InclusionsExclusions'
import Itinerary from '@/components/trips/Itinerary'
import TripGallery from '@/components/trips/TripGallery'
import TripHero from '@/components/trips/TripHero'
import TripQuickFacts from '@/components/trips/TripQuickFacts'
import TripSection from '@/components/trips/TripSection'

interface TripDetailProps {
  trip: Trip
  /** The booking card and mobile bar. Off for the admin preview, where it would cover the page. */
  showBooking?: boolean
}

export default function TripDetail({ trip, showBooking = true }: TripDetailProps) {
  const faqItems = trip.faqs.map((f, i) => ({
    id: `faq-${i}`,
    question: f.q,
    answer: f.a,
  }))
  const hasInclusions = trip.inclusions.length > 0 || trip.exclusions.length > 0

  return (
    <>
      <TripHero trip={trip} showAvailability={showBooking} />

      <div className="bg-sand pb-24 lg:pb-12">
        <Container className="py-10">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1 space-y-12">
              <TripQuickFacts trip={trip} />

              {trip.summary && (
                <TripSection title="About this trip">
                  <p className="whitespace-pre-line break-words leading-relaxed text-stone">{trip.summary}</p>
                </TripSection>
              )}

              {trip.gallery.length > 0 && (
                <TripSection title="Gallery">
                  <TripGallery images={trip.gallery} title={trip.title} />
                </TripSection>
              )}

              {trip.itinerary.length > 0 && (
                <TripSection title="Day-by-day itinerary">
                  <Itinerary days={trip.itinerary} />
                </TripSection>
              )}

              {hasInclusions && (
                <TripSection title="What’s included">
                  <InclusionsExclusions inclusions={trip.inclusions} exclusions={trip.exclusions} />
                </TripSection>
              )}

              {trip.thingsToCarry.length > 0 && (
                <TripSection title="Things to carry" icon={Backpack}>
                  <div className="rounded-3xl bg-white p-6">
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {trip.thingsToCarry.map((item, index) => (
                        <li key={`${index}-${item}`} className="flex items-start gap-2 text-sm text-stone">
                          <span className="mt-1 text-sunset">·</span>
                          <span className="min-w-0 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TripSection>
              )}

              {trip.safetyNotes.length > 0 && (
                <TripSection title="Safety & fitness" icon={ShieldCheck}>
                  <div className="space-y-3 rounded-3xl bg-white p-6">
                    {trip.safetyNotes.map((note, index) => (
                      <p key={`${index}-${note}`} className="flex gap-2 text-sm leading-relaxed text-stone">
                        <span className="mt-1 shrink-0 text-sunset">✓</span>
                        <span className="min-w-0 break-words">{note}</span>
                      </p>
                    ))}
                  </div>
                </TripSection>
              )}

              {faqItems.length > 0 && (
                <TripSection title="Frequently asked questions">
                  <div className="rounded-3xl bg-white px-6">
                    <Accordion items={faqItems} />
                  </div>
                </TripSection>
              )}
            </div>

            {showBooking && (
              <aside className="w-80 shrink-0">
                <BookingCTA trip={trip} />
              </aside>
            )}
          </div>
        </Container>
      </div>
    </>
  )
}
