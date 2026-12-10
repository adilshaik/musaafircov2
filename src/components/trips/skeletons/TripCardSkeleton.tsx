import Skeleton from '@/components/ui/Skeleton'

// Loading twin of TripCard: same aspect ratio, radius and padding, with the badge row and meta area
export default function TripCardSkeleton() {
  return (
    <div className="relative isolate flex aspect-4/5 h-full flex-col justify-between overflow-hidden rounded-3xl bg-forest p-4 shadow-soft sm:p-5">
      <Skeleton dark className="absolute inset-0 -z-10 rounded-none" />
      <div className="flex gap-2 text-xs">
        <Skeleton className="h-[2em] w-16 rounded-full bg-white/20" />
        <Skeleton className="h-[2em] w-20 rounded-full bg-white/20" />
      </div>
      <div>
        <div className="mb-1.5 text-sm">
          <Skeleton className="h-[1.2em] w-1/3 bg-white/20" />
        </div>
        <div className="space-y-2 text-xl sm:text-2xl">
          <Skeleton className="h-[1.15em] w-4/5 bg-white/25" />
          <Skeleton className="h-[1.15em] w-3/5 bg-white/25" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-sm">
            <Skeleton className="h-[1.2em] w-24 bg-white/20" />
          </div>
          <div className="text-base">
            <Skeleton className="h-[2.1em] w-28 rounded-full bg-white/60" />
          </div>
        </div>
      </div>
    </div>
  )
}
