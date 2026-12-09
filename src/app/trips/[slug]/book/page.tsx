import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Button from '@/components/ui/Button'
import BookingForm from '@/components/bookings/BookingForm'
import DeparturePicker, { type DepartureChoice } from '@/components/bookings/DeparturePicker'
import { requireUser } from '@/lib/auth/require-user'
import { getTripBookingConfig } from '@/lib/bookings/config'
import { isDeparturePast } from '@/lib/bookings/departures'
import { getBookingQuote, getDepartureAvailability } from '@/lib/bookings/queries'
import { getTripBySlug } from '@/lib/trips'
import { listSavedTravellers } from '@/lib/travellers/queries'

interface BookPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ departure?: string | string[] }>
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

export default async function BookTripPage({ params, searchParams }: BookPageProps) {
  const { slug } = await params
  const { departure } = await searchParams
  const departureParam = Array.isArray(departure) ? departure[0] : departure

  const trip = await getTripBySlug(slug)
  if (!trip) notFound()

  const callback = `/trips/${slug}/book${departureParam ? `?departure=${encodeURIComponent(departureParam)}` : ''}`
  const user = await requireUser(callback)

  const availabilities = await Promise.all(trip.dates.map((date) => getDepartureAvailability(slug, date.id)))
  const choices = trip.dates.flatMap<DepartureChoice>((date, index) => {
    const availability = availabilities[index]
    return availability
      ? [{ availability, price: date.priceOverride ?? trip.basePrice, departed: isDeparturePast(date) }]
      : []
  })
  const bookable = choices.filter((choice) => !choice.departed && choice.availability.seatsLeft > 0)
  const chosen = bookable.find((choice) => choice.availability.departureId === departureParam)

  const [quote, config, savedTravellers] = chosen
    ? await Promise.all([
        getBookingQuote(slug, chosen.availability.departureId, 1),
        getTripBookingConfig(slug),
        listSavedTravellers(user.id),
      ])
    : [null, null, null]

  return (
    <>
      <PageHeader label="Book your spot" title={trip.title} />

      <div className="bg-sand py-10 md:py-16">
        <Container>
          {bookable.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center">
              <h2 className="font-display text-2xl font-bold text-forest">
                No batches are open for booking
              </h2>
              <p className="mt-2 text-stone">
                Every batch is full or has already left. Have a look at our other trips.
              </p>
              <Button href="/trips" className="mt-6">
                Explore trips
              </Button>
            </div>
          ) : quote && config && savedTravellers && chosen ? (
            <div className="space-y-6">
              <p className="text-sm text-stone">
                Batch:{' '}
                <span className="font-semibold text-forest">{chosen.availability.label}</span>{' '}
                ({chosen.availability.seatsLeft} seats left).{' '}
                <Link
                  href={`/trips/${slug}/book`}
                  className="font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                >
                  Change batch
                </Link>
              </p>
              <BookingForm
                key={chosen.availability.departureId}
                quote={quote}
                userName={user.name}
                savedTravellers={savedTravellers}
                travellerFields={config.travellerFields}
                tripFields={config.tripFields}
                terms={config.terms}
              />
            </div>
          ) : (
            <div className="mx-auto max-w-xl space-y-4">
              <h2 className="font-display text-2xl font-bold text-forest">Choose your batch</h2>
              <DeparturePicker tripSlug={slug} choices={choices} />
            </div>
          )}
        </Container>
      </div>
    </>
  )
}
