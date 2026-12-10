import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Button from '@/components/ui/Button'
import AvailabilityBadge from '@/components/trips/AvailabilityBadge'
import { tripAvailability } from '@/lib/bookings/departures'
import { formatDate, formatPrice } from '@/lib/utils'

const WHATSAPP_HREF = 'https://wa.me/919876543210'

interface BookingCTAProps {
  trip: Trip
}

export default function BookingCTA({ trip }: BookingCTAProps) {
  const { state, nextDeparture } = tripAvailability(trip)
  const bookHref = `/trips/${trip.slug}/book`

  return (
    <>
      {/* Desktop sticky sidebar card */}
      <div className="hidden lg:block sticky top-24">
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(26,36,33,0.12)] p-6 space-y-5">
          <div>
            <p className="text-xs text-stone uppercase tracking-wider">Starting from</p>
            <p className="font-accent text-4xl text-forest mt-1">
              {formatPrice(trip.basePrice)}
              <span className="font-sans text-sm text-stone font-normal ml-1">/person</span>
            </p>
          </div>

          {nextDeparture && (
            <div className="bg-sand-dark rounded-2xl p-4 text-sm">
              <p className="text-stone">
                Next batch:{' '}
                <span className="font-semibold text-forest">
                  {formatDate(nextDeparture.startDate)}
                </span>
              </p>
            </div>
          )}

          {state === 'open' ? (
            <Button href={bookHref} variant="primary" size="md" fullWidth>
              Book this trip
            </Button>
          ) : (
            <div className="space-y-2">
              <Button disabled variant="primary" size="md" fullWidth>
                {state === 'full' ? 'Fully booked' : 'Trip completed'}
              </Button>
              {state === 'completed' && (
                <Link href="/trips" className="block text-center text-sm font-semibold text-forest underline">
                  See upcoming trips
                </Link>
              )}
            </div>
          )}

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-full border-2 border-green-500 text-green-600 font-semibold text-sm hover:bg-green-50 transition-colors"
          >
            <MessageCircle size={16} />
            {state === 'full' ? 'Join the waitlist on WhatsApp' : 'Ask on WhatsApp'}
          </a>
        </div>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-stone/10 px-4 py-3 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-stone">From</p>
          <p className="font-semibold text-forest">{formatPrice(trip.basePrice)}</p>
        </div>
        {state === 'open' ? (
          <Button href={bookHref} variant="primary" size="md">
            Book now
          </Button>
        ) : state === 'completed' ? (
          <Button href="/trips" variant="outline" size="sm" className="shrink-0 whitespace-nowrap">
            Upcoming trips
          </Button>
        ) : (
          <AvailabilityBadge state={state} className="shrink-0 whitespace-nowrap" />
        )}
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full border-2 border-green-500 text-green-600"
          aria-label={state === 'full' ? 'Join the waitlist on WhatsApp' : 'WhatsApp'}
        >
          <MessageCircle size={18} />
        </a>
      </div>
    </>
  )
}
