import Skeleton from '@/components/ui/Skeleton'
import PriceRowsSkeleton from '@/components/bookings/skeletons/PriceRowsSkeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of OrderSummary: header, traveller rows, price block
export default function OrderSummarySkeleton() {
  return (
    <div className="space-y-6 rounded-3xl bg-white p-5 shadow-lift sm:p-8">
      <div className="space-y-2">
        <TextSkeleton textClass="text-xs" width="w-28" />
        <TextSkeleton textClass="font-display text-2xl font-bold" width="w-3/4" />
        <TextSkeleton textClass="text-base sm:text-sm" width="w-1/2" />
      </div>
      <div className="space-y-3">
        <TextSkeleton textClass="text-sm" width="w-28" />
        {[0, 1].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <Skeleton className="size-9 shrink-0 rounded-full" />
            <TextSkeleton textClass="text-base" width="w-1/2" className="flex-1" />
          </div>
        ))}
      </div>
      <PriceRowsSkeleton />
    </div>
  )
}
