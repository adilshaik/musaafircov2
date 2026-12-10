'use client'

import { useState } from 'react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import {
  ACTION_CELL_CLASSES,
  BODY_CLASSES,
  CELL_CLASSES,
  HEAD_CELL_CLASSES,
  HEAD_CLASSES,
  HEAD_ROW_CLASSES,
  ROW_CLASSES,
  ROW_HEADER_CLASSES,
  TABLE_CLASSES,
} from '@/components/admin/tableKit'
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

export default function TripsTable({ trips }: TripsTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table role="table" className={TABLE_CLASSES}>
        <caption className="sr-only">All trips, including drafts</caption>
        <thead role="rowgroup" className={HEAD_CLASSES}>
          <tr role="row" className={HEAD_ROW_CLASSES}>
            {['Trip', 'Status', 'Type', 'Price', 'Departures', 'Featured', 'Actions'].map((header) => (
              <th key={header} role="columnheader" scope="col" className={HEAD_CELL_CLASSES}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={BODY_CLASSES}>
          {trips.map((trip) => (
            <tr key={trip.slug} role="row" className={ROW_CLASSES}>
              <th role="rowheader" scope="row" className={ROW_HEADER_CLASSES}>
                <p className="break-words font-semibold text-forest">{trip.title}</p>
                <p className="break-all text-stone">/{trip.slug}</p>
              </th>
              <td role="cell" data-label="Status" className={CELL_CLASSES}>
                <Badge variant={trip.status === 'published' ? 'sunset' : 'stone'}>{trip.status}</Badge>
              </td>
              <td role="cell" data-label="Type" className={CELL_CLASSES}>
                {TYPE_LABELS[trip.type]}
              </td>
              <td role="cell" data-label="Price" className={CELL_CLASSES}>
                {formatPrice(trip.basePrice)}
              </td>
              <td role="cell" data-label="Departures" className={CELL_CLASSES}>
                {trip.dates.length}
              </td>
              <td role="cell" data-label="Featured" className={CELL_CLASSES}>
                {trip.featured ? 'Yes' : 'No'}
              </td>
              <td role="cell" className={ACTION_CELL_CLASSES}>
                <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:items-start">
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
