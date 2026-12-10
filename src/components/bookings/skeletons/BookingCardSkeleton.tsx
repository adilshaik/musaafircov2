import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of BookingCard
export default function BookingCardSkeleton() {
  return (
    <div className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
      <Skeleton className="h-6 w-32 rounded-full" />
      <div className="space-y-2">
        <TextSkeleton textClass="font-display text-xl font-bold sm:text-2xl" width="w-3/4" />
        <TextSkeleton textClass="text-base sm:text-sm" width="w-1/2" />
      </div>
      <div className="grid gap-4 rounded-2xl bg-sand p-4 sm:grid-cols-3">
        <div className="space-y-2 sm:col-span-2">
          <TextSkeleton textClass="text-xs" width="w-28" />
          <TextSkeleton textClass="text-base" width="w-2/3" />
        </div>
        <div className="space-y-2">
          <TextSkeleton textClass="text-xs" width="w-12" />
          <TextSkeleton textClass="font-accent text-3xl leading-tight" width="w-24" />
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TextSkeleton textClass="text-sm" width="w-40" />
        <Skeleton className="h-12 w-full rounded-full sm:w-44" />
      </div>
    </div>
  )
}
