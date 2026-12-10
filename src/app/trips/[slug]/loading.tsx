import TripDetailSkeleton from '@/components/trips/skeletons/TripDetailSkeleton'

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <TripDetailSkeleton />
    </div>
  )
}
