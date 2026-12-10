import Skeleton from '@/components/ui/Skeleton'
import PriceRowsSkeleton from '@/components/bookings/skeletons/PriceRowsSkeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of PriceCard / OrderSummary price block
export default function PriceCardSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl bg-white p-5 shadow-lift sm:p-6">
      <div className="space-y-2">
        <TextSkeleton textClass="font-display text-xl font-bold" width="w-3/4" />
        <TextSkeleton textClass="text-base sm:text-sm" width="w-1/2" />
      </div>
      <PriceRowsSkeleton />
      <Skeleton className="hidden h-14 w-full rounded-full lg:block" />
    </div>
  )
}
