'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import ConfirmActions from '@/components/admin/ConfirmActions'
import { deleteTripAction } from '@/lib/admin/trip-actions'
import type { AdminTrip } from '@/types/trip'

interface TripDeleteConfirmProps {
  trip: AdminTrip
  onDone: () => void
}

export default function TripDeleteConfirm({ trip, onDone }: TripDeleteConfirmProps) {
  const router = useRouter()
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()

  const confirm = () => {
    setError(undefined)
    startTransition(async () => {
      const result = await deleteTripAction(trip.slug)
      if (result.ok) {
        onDone()
        router.refresh()
        return
      }
      setError(result.error ?? 'Something went wrong. Please try again.')
    })
  }

  return (
    <div className="space-y-4">
      {error && <Alert>{error}</Alert>}
      <p className="text-sm text-stone">
        <span className="font-semibold text-forest">{trip.title}</span> and its departures will be deleted. A trip
        with bookings cannot be deleted. This cannot be undone.
      </p>
      <ConfirmActions confirmLabel={pending ? 'Deleting…' : 'Delete trip'} pending={pending} onConfirm={confirm} onCancel={onDone} />
    </div>
  )
}
