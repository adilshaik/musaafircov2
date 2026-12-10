import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of the mobile BookingSummaryBar
export default function SummaryBarSkeleton() {
  return (
    <div className="glass sticky bottom-0 z-30 -mx-(--gutter) border-t border-stone/15 px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <TextSkeleton textClass="text-xs" width="w-24" />
          <TextSkeleton textClass="font-accent text-3xl leading-none" width="w-28" />
        </div>
        <Skeleton className="h-12 w-32 rounded-full" />
      </div>
    </div>
  )
}
