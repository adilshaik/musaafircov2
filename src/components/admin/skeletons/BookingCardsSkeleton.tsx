import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'

// Mirrors the collapsed AdminBookingCard rows
export default function BookingCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex min-h-14 items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-soft">
          <div className="min-w-0 flex-1 space-y-2">
            <TextSkeleton textClass="text-base font-semibold" widthClass="w-1/2 max-w-48" />
            <TextSkeleton textClass="text-sm" widthClass="w-4/5 max-w-72" />
          </div>
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
      ))}
    </div>
  )
}
