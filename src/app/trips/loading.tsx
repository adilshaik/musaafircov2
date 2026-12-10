import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import TripsExplorerSkeleton from '@/components/trips/skeletons/TripsExplorerSkeleton'

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <PageHeaderSkeleton />
      <TripsExplorerSkeleton />
    </div>
  )
}
