import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of PaymentCard: amount, hold countdown, QR frame, copy rows, transaction field
export default function PaymentCardSkeleton() {
  return (
    <div className="space-y-6 rounded-3xl bg-white p-5 shadow-lift sm:p-8">
      <div className="flex flex-col items-center gap-2">
        <TextSkeleton textClass="text-xs" width="w-32" />
        <TextSkeleton textClass="font-accent text-6xl leading-tight" width="w-48" />
        <TextSkeleton textClass="text-base sm:text-sm" width="w-36" />
      </div>
      <div className="space-y-2 rounded-2xl bg-sunset/10 p-4">
        <div className="flex items-center justify-between gap-3">
          <TextSkeleton textClass="text-sm" width="w-32" />
          <TextSkeleton textClass="font-accent text-3xl leading-none" width="w-16" />
        </div>
        <Skeleton className="h-1.5 w-full rounded-full" />
      </div>
      <div className="space-y-4">
        <TextSkeleton textClass="text-base" width="w-52" />
        <Skeleton className="h-14 w-full rounded-full md:hidden" />
        <div className="flex justify-center">
          <Skeleton className="aspect-square w-full max-w-73 rounded-3xl" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Skeleton className="h-14 w-full rounded-2xl" />
          <Skeleton className="h-14 w-full rounded-2xl" />
        </div>
      </div>
      <div className="space-y-4">
        <TextSkeleton textClass="text-base" width="w-56" />
        <Skeleton className="h-12 w-full rounded-2xl" />
        <Skeleton className="h-14 w-full rounded-full" />
      </div>
    </div>
  )
}
