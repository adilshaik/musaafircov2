import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import SectionHeadingSkeleton from '@/components/shared/skeletons/SectionHeadingSkeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'

// Loading twin of TripCard: 4:5 photo-forward card with chips, title and price pill
export function TripCardPlaceholder() {
  return (
    <div className="relative flex aspect-4/5 h-full flex-col justify-between overflow-hidden rounded-3xl bg-forest p-4 shadow-soft sm:p-5">
      <div className="flex gap-2">
        <Skeleton dark className="h-6 w-16 rounded-full" />
        <Skeleton dark className="h-6 w-20 rounded-full" />
      </div>
      <div>
        <div className="mb-1.5 text-sm">
          <Skeleton dark className="h-[1.1em] w-28" />
        </div>
        <SkeletonText lines={['w-4/5', 'w-1/2']} dark className="font-display text-xl sm:text-2xl" />
        <div className="mt-4 flex items-center justify-between gap-3">
          <Skeleton dark className="h-4 w-24" />
          <Skeleton dark className="h-9 w-28 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// Loading twin of FeaturedTrips: heading, edge-bleeding rail below lg, grid from lg, CTA button
export default function FeaturedTripsSkeleton() {
  return (
    <section className="bg-sand py-section">
      <Container>
        <SectionHeadingSkeleton titleLines={['w-full', 'w-2/3']} />
        <div className="-mx-(--gutter) flex gap-4 overflow-hidden px-(--gutter) pb-4 sm:gap-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:px-0 lg:pb-0 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-[82%] shrink-0 sm:w-[46%] lg:w-auto">
              <TripCardPlaceholder />
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Skeleton className="h-14 w-full rounded-full sm:w-52" />
        </div>
      </Container>
    </section>
  )
}
