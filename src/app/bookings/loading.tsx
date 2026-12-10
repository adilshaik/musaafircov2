import Container from '@/components/layout/Container'
import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import BookingCardSkeleton from '@/components/bookings/skeletons/BookingCardSkeleton'

const CARD_COUNT = 3

export default function BookingsLoading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <PageHeaderSkeleton description={false} titleWidth="w-2/5" />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow className="space-y-5">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <BookingCardSkeleton key={i} />
          ))}
        </Container>
      </div>
    </div>
  )
}
