import Container from '@/components/layout/Container'
import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import TravellerCardSkeleton from '@/components/travellers/skeletons/TravellerCardSkeleton'
import TravellersHeaderSkeleton from '@/components/travellers/skeletons/TravellersHeaderSkeleton'

const CARD_COUNT = 4

export default function SavedTravellersLoading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <PageHeaderSkeleton />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow className="space-y-6">
          <TravellersHeaderSkeleton />
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: CARD_COUNT }).map((_, i) => (
              <TravellerCardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </div>
    </div>
  )
}
