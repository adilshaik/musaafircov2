import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import BookingForm from '@/components/trips/BookingForm'
import BookingSummary from '@/components/trips/BookingSummary'
import { requireUser } from '@/lib/auth/require-user'
import { getTripBySlug } from '@/lib/trips'

interface BookPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params
  const trip = await getTripBySlug(slug)
  if (!trip) return {}
  return {
    title: `Book ${trip.title}`,
    robots: { index: false },
  }
}

export default async function BookTripPage({ params }: BookPageProps) {
  const { slug } = await params
  const trip = await getTripBySlug(slug)
  if (!trip) notFound()

  const user = await requireUser(`/trips/${slug}/book`)
  const soldOut = !trip.dates.some((d) => d.slotsLeft > 0)

  return (
    <>
      <div className="bg-forest pt-28 pb-12">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset mb-3 font-sans">
            Book your spot
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-sand">
            {trip.title}
          </h1>
        </Container>
      </div>

      <div className="bg-sand py-10 md:py-16">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-5">
            <aside className="lg:col-span-2 lg:sticky lg:top-24">
              <BookingSummary trip={trip} />
            </aside>
            <div className="lg:col-span-3">
              {soldOut ? (
                <div className="rounded-3xl bg-white p-8 text-center">
                  <h2 className="font-display text-2xl font-bold text-forest">
                    This trip is sold out
                  </h2>
                  <p className="mt-2 text-stone">
                    All batches are full right now. Have a look at our other trips.
                  </p>
                  <Button href="/trips" className="mt-6">
                    Explore trips
                  </Button>
                </div>
              ) : (
                <BookingForm trip={trip} user={{ name: user.name, email: user.email }} />
              )}
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}
