import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

export default function DepartureCardSkeleton() {
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 rounded-3xl border-2 border-stone/15 bg-white p-4 sm:grid-cols-[auto_1fr_auto_auto] sm:p-5">
      <Skeleton className="row-span-2 size-12 rounded-2xl sm:row-span-1" />
      <div className="min-w-0 space-y-1.5">
        <TextSkeleton textClass="text-base" width="w-3/4" />
        <TextSkeleton textClass="text-sm" width="w-1/2" />
        <Skeleton className="h-1.5 w-full rounded-full" />
      </div>
      <TextSkeleton textClass="font-accent text-2xl leading-none" width="w-20" />
    </div>
  )
}
