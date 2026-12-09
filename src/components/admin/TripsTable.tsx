'use client'

import { useState } from 'react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import TripDeleteConfirm from '@/components/admin/TripDeleteConfirm'
import TripStatusToggle from '@/components/admin/TripStatusToggle'
import { formatPrice } from '@/lib/utils'
import type { AdminTrip } from '@/types/trip'

interface TripsTableProps {
  trips: AdminTrip[]
}

interface Dialog {
  trip: AdminTrip
  open: boolean
}

const TYPE_LABELS: Record<AdminTrip['type'], string> = {
  trek: 'Trek',
  weekend: 'Weekend',
  backpacking: 'Backpacking',
  roadtrip: 'Road trip',
}

const CELL =
  'px-4 py-3 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-1.5 max-md:before:text-xs max-md:before:text-stone max-md:before:content-[attr(data-label)]'

export default function TripsTable({ trips }: TripsTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table className="w-full rounded-3xl bg-white text-left text-sm shadow-[0_8px_30px_rgba(26,36,33,0.08)] max-md:block max-md:bg-transparent max-md:shadow-none">
        <caption className="sr-only">All trips, including drafts</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-stone/15 text-xs uppercase tracking-wider text-stone">
            {['Trip', 'Status', 'Type', 'Price', 'Departures', 'Featured', 'Actions'].map((header) => (
              <th key={header} scope="col" className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {trips.map((trip) => (
            <tr
              key={trip.slug}
              className="border-b border-stone/10 last:border-0 max-md:block max-md:rounded-3xl max-md:border-0 max-md:bg-white max-md:p-5 max-md:shadow-[0_8px_30px_rgba(26,36,33,0.08)]"
            >
              <th scope="row" className="px-4 py-3 text-left font-normal max-md:block max-md:px-0 max-md:py-1.5">
                <p className="break-words font-semibold text-forest">{trip.title}</p>
                <p className="break-all text-stone">/{trip.slug}</p>
              </th>
              <td data-label="Status" className={CELL}>
                <Badge variant={trip.status === 'published' ? 'sunset' : 'stone'}>{trip.status}</Badge>
              </td>
              <td data-label="Type" className={CELL}>
                {TYPE_LABELS[trip.type]}
              </td>
              <td data-label="Price" className={CELL}>
                {formatPrice(trip.basePrice)}
              </td>
              <td data-label="Departures" className={CELL}>
                {trip.dates.length}
              </td>
              <td data-label="Featured" className={CELL}>
                {trip.featured ? 'Yes' : 'No'}
              </td>
              <td className="px-4 py-3 max-md:px-0 max-md:pb-0 max-md:pt-3">
                <div className="flex flex-wrap items-start gap-2">
                  <Button href={`/admin/trips/${trip.slug}/edit`} size="sm" variant="outline" aria-label={`Edit ${trip.title}`}>
                    Edit
                  </Button>
                  <Button href={`/admin/trips/${trip.slug}`} size="sm" variant="ghost" aria-label={`View bookings for ${trip.title}`}>
                    Bookings
                  </Button>
                  <Button
                    href={`/trips/${trip.slug}`}
                    size="sm"
                    variant="ghost"
                    target="_blank"
                    aria-label={`View public page for ${trip.title}`}
                  >
                    Public page
                  </Button>
                  <TripStatusToggle trip={trip} />
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={`Delete ${trip.title}`}
                    onClick={() => setDialog({ trip, open: true })}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        open={dialog?.open ?? false}
        onClose={close}
        title={dialog ? `Delete ${dialog.trip.title}?` : 'Delete trip?'}
        size="sm"
      >
        {dialog && <TripDeleteConfirm trip={dialog.trip} onDone={close} />}
      </Modal>
    </>
  )
}
