'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Button from '@/components/ui/Button'
import { setTripStatusAction } from '@/lib/admin/trip-actions'
import type { AdminTrip } from '@/types/trip'

interface TripStatusToggleProps {
  trip: AdminTrip
}

export default function TripStatusToggle({ trip }: TripStatusToggleProps) {
  const router = useRouter()
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()
  const publishing = trip.status === 'draft'

  const toggle = () => {
    setError(undefined)
    startTransition(async () => {
      const result = await setTripStatusAction(trip.slug, publishing ? 'published' : 'draft')
      if (result.ok) {
        router.refresh()
        return
      }
      setError(result.error ?? 'Something went wrong. Please try again.')
    })
  }

  return (
    <div className="space-y-1">
      <Button
        type="button"
        size="sm"
        variant="ghost"
        className="max-md:w-full"
        loading={pending}
        aria-label={`${publishing ? 'Publish' : 'Unpublish'} ${trip.title}`}
        onClick={toggle}
      >
        {publishing ? 'Publish' : 'Unpublish'}
      </Button>
      {error && (
        <p role="alert" className="max-w-56 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
