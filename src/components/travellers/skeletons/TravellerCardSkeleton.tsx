import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of a saved-traveller card
export default function TravellerCardSkeleton() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <Skeleton className="size-11 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <TextSkeleton textClass="text-base" width="w-2/3" />
          <TextSkeleton textClass="text-sm" width="w-1/3" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Skeleton className="h-11 rounded-full" />
        <Skeleton className="h-11 rounded-full" />
      </div>
    </div>
  )
}
