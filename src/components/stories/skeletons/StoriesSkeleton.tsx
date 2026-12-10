import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'
import { cn } from '@/lib/utils'

const photoRatios = ['aspect-4/3', 'aspect-4/5', 'aspect-square']
const CARD_COUNT = 6

// Loading twin of StoryCard: photo top, stars + date row, quote lines, author footer
function StoryCardSkeleton({ index }: { index: number }) {
  return (
    <div className="mb-6 flex break-inside-avoid flex-col overflow-hidden rounded-3xl bg-white shadow-soft lg:mb-8">
      <Skeleton className={cn('w-full rounded-none', photoRatios[index % photoRatios.length])} />
      <div className="flex flex-col gap-4 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
        <SkeletonText
          lines={['w-full', 'w-full', 'w-11/12', 'w-2/3']}
          className="font-display text-base sm:text-lg"
        />
        <div className="flex items-center gap-3 border-t border-stone/15 pt-4">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Loading twin of the Kahaniya body: summary strip plus a 1/2/3-column masonry of story cards
export default function StoriesSkeleton() {
  return (
    <section className="bg-sand pt-8 pb-section md:pt-12">
      <Container>
        <div className="mb-8 md:mb-12">
          <Skeleton className="h-16 w-full max-w-sm rounded-3xl" />
        </div>
        <div className="gap-6 md:columns-2 lg:columns-3 lg:gap-8">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <StoryCardSkeleton key={i} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
