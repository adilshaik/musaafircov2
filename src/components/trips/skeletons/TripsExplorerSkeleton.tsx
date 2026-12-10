import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import TripCardSkeleton from '@/components/trips/skeletons/TripCardSkeleton'

const CARD_COUNT = 6
const FILTER_CHIP_COUNT = 4

// Loading twin of TripsExplorer: filter sidebar, search bar, count line and card grid at the real breakpoints
export default function TripsExplorerSkeleton() {
  return (
    <div className="bg-sand pt-6 pb-section md:pt-10">
      <Container>
        <div className="flex items-start gap-8 xl:gap-12">
          <aside className="hidden w-72 shrink-0 space-y-6 rounded-3xl bg-white p-6 shadow-soft lg:block">
            <div className="flex min-h-11 items-center text-xl">
              <Skeleton className="h-[1.2em] w-20" />
            </div>
            {['Trip type', 'Difficulty'].map((label) => (
              <div key={label} className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: FILTER_CHIP_COUNT }).map((_, i) => (
                    <Skeleton key={i} className="h-11 w-20 rounded-full" />
                  ))}
                </div>
              </div>
            ))}
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="min-h-12 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-11 w-full" />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="-mx-(--gutter) space-y-3 border-b border-stone/10 px-(--gutter) py-3 glass lg:mx-0 lg:rounded-3xl lg:border lg:px-4">
              <Skeleton className="h-12 w-full rounded-full" />
              <div className="flex gap-2 overflow-hidden lg:hidden">
                {Array.from({ length: FILTER_CHIP_COUNT }).map((_, i) => (
                  <Skeleton key={i} className="h-11 w-24 shrink-0 rounded-full" />
                ))}
              </div>
            </div>

            <div className="mt-6 mb-5 text-base">
              <Skeleton className="h-[1.5em] w-32" />
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
              {Array.from({ length: CARD_COUNT }).map((_, i) => (
                <li key={i}>
                  <TripCardSkeleton />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  )
}
