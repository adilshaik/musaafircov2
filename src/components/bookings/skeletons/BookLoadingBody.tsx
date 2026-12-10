'use client'

import { useSearchParams } from 'next/navigation'
import BookingFormSkeleton from '@/components/bookings/skeletons/BookingFormSkeleton'
import DepartureCardSkeleton from '@/components/bookings/skeletons/DepartureCardSkeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

const DEPARTURE_COUNT = 3

// The book page shows the form once a batch is in the URL, otherwise the batch list; the skeleton follows suit
export default function BookLoadingBody() {
  const hasDeparture = useSearchParams().has('departure')

  if (hasDeparture) return <BookingFormSkeleton />

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <TextSkeleton textClass="font-display text-2xl font-bold" width="w-48" />
      <TextSkeleton textClass="text-base" width="w-56" />
      <div className="space-y-3">
        {Array.from({ length: DEPARTURE_COUNT }).map((_, i) => (
          <DepartureCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
