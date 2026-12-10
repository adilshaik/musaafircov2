'use client'

import { useState } from 'react'
import type { Trip } from '@/types/trip'
import BookingAction, { type BookingActionState } from '@/components/trips/BookingAction'
import DepartureList, { bookingHref } from '@/components/trips/DepartureList'
import MobileBookingBar from '@/components/trips/MobileBookingBar'
import WhatsAppLink from '@/components/trips/WhatsAppLink'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { isBookable, type tripAvailability } from '@/lib/bookings/departures'
import { formatPrice } from '@/lib/utils'

interface MobileBookingDockProps {
  trip: Pick<Trip, 'slug' | 'basePrice' | 'dates'>
  state: ReturnType<typeof tripAvailability>['state']
}

// Phone booking bar: one bookable batch goes straight to booking, several open a date sheet
export default function MobileBookingDock({ trip, state }: MobileBookingDockProps) {
  const [open, setOpen] = useState(false)
  const bookable = trip.dates.filter((date) => isBookable(date))
  const closedState: BookingActionState | null =
    state !== 'open' ? state : bookable.length === 0 ? 'soon' : null

  return (
    <>
      <MobileBookingBar>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-stone">From</p>
          <p className="truncate text-lg font-bold text-forest">{formatPrice(trip.basePrice)}</p>
        </div>
        {closedState ? (
          <BookingAction state={closedState} compact />
        ) : bookable.length === 1 ? (
          <Button href={bookingHref(trip.slug, bookable[0].id)} className="shrink-0">
            Book now
          </Button>
        ) : (
          <Button onClick={() => setOpen(true)} className="shrink-0" aria-haspopup="dialog">
            Choose dates
          </Button>
        )}
        <WhatsAppLink waitlist={state === 'full'} iconOnly />
      </MobileBookingBar>

      <Modal open={open} onClose={() => setOpen(false)} title="Choose your dates">
        <DepartureList trip={trip} />
      </Modal>
    </>
  )
}
