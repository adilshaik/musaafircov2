import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of the count + meter + Add button card
export default function TravellersHeaderSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <TextSkeleton textClass="font-accent text-3xl leading-none" width="w-14" />
          <TextSkeleton textClass="text-sm" width="w-28" />
        </div>
        <Skeleton className="h-12 w-40 rounded-full" />
      </div>
      <Skeleton className="h-1.5 w-full rounded-full" />
    </div>
  )
}
