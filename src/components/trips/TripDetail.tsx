import { Backpack, ShieldCheck } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Container from '@/components/layout/Container'
import Reveal from '@/components/motion/Reveal'
import BookingCTA from '@/components/trips/BookingCTA'
import InclusionsExclusions from '@/components/trips/InclusionsExclusions'
import Itinerary from '@/components/trips/Itinerary'
import TripChecklist from '@/components/trips/TripChecklist'
import TripFaq from '@/components/trips/TripFaq'
import TripGallery from '@/components/trips/TripGallery'
import TripHero from '@/components/trips/TripHero'
import TripSection from '@/components/trips/TripSection'
import TripSectionNav, { type TripNavSection } from '@/components/trips/TripSectionNav'
import { tripAvailability } from '@/lib/bookings/departures'

interface TripDetailProps {
  trip: Trip
  /** The booking card, mobile bar and section nav. Off for the admin preview, where they would cover the page. */
  showBooking?: boolean
  /** h2 when the page already has its own h1, e.g. the admin preview. */
  headingLevel?: 'h1' | 'h2'
}

export default function TripDetail({ trip, showBooking = true, headingLevel = 'h1' }: TripDetailProps) {
  const availability = tripAvailability(trip)

  const sections: (TripNavSection & { present: boolean })[] = [
    { id: 'about', label: 'About', present: Boolean(trip.summary) },
    { id: 'gallery', label: 'Gallery', present: trip.gallery.length > 0 },
    { id: 'itinerary', label: 'Itinerary', present: trip.itinerary.length > 0 },
    { id: 'included', label: 'Included', present: trip.inclusions.length > 0 || trip.exclusions.length > 0 },
    { id: 'carry', label: 'Pack list', present: trip.thingsToCarry.length > 0 },
    { id: 'safety', label: 'Safety', present: trip.safetyNotes.length > 0 },
    { id: 'faq', label: 'FAQs', present: trip.faqs.length > 0 },
  ]
  const navSections = sections.filter((s) => s.present).map(({ id, label }) => ({ id, label }))
  const has = (id: string) => sections.some((s) => s.id === id && s.present)

  return (
    <>
      <TripHero
        trip={trip}
        availability={availability}
        showAvailability={showBooking}
        headingLevel={headingLevel}
      />

      <div className="bg-sand pb-28 lg:pb-0">
        {showBooking && navSections.length > 1 && <TripSectionNav sections={navSections} />}

        <Container className="py-10 md:py-16">
          <div className="flex gap-10 xl:gap-16">
            <div className="min-w-0 flex-1 space-y-14 md:space-y-20">
              {has('about') && (
                <TripSection id="about" title="About this trip">
                  <Reveal>
                    <p className="max-w-3xl text-fluid-lead whitespace-pre-line text-forest/80 wrap-break-word">
                      {trip.summary}
                    </p>
                  </Reveal>
                </TripSection>
              )}

              {has('gallery') && (
                <TripSection id="gallery" title="Gallery">
                  <TripGallery images={trip.gallery} title={trip.title} />
                </TripSection>
              )}

              {has('itinerary') && (
                <TripSection id="itinerary" title="Day-by-day itinerary">
                  <Itinerary days={trip.itinerary} />
                </TripSection>
              )}

              {has('included') && (
                <TripSection id="included" title="What’s included">
                  <InclusionsExclusions inclusions={trip.inclusions} exclusions={trip.exclusions} />
                </TripSection>
              )}

              {has('carry') && (
                <TripSection id="carry" title="Things to carry" icon={Backpack}>
                  <TripChecklist items={trip.thingsToCarry} columns />
                </TripSection>
              )}

              {has('safety') && (
                <TripSection id="safety" title="Safety & fitness" icon={ShieldCheck}>
                  <TripChecklist items={trip.safetyNotes} />
                </TripSection>
              )}

              {has('faq') && (
                <TripSection id="faq" title="Frequently asked questions">
                  <TripFaq faqs={trip.faqs} />
                </TripSection>
              )}
            </div>

            {showBooking && (
              <aside className="contents lg:block lg:w-80 lg:shrink-0 xl:w-96">
                <BookingCTA trip={trip} availability={availability} />
              </aside>
            )}
          </div>
        </Container>
      </div>
    </>
  )
}
