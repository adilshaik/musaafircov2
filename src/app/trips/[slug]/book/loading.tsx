import Container from '@/components/layout/Container'
import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import BookingStepsSkeleton from '@/components/bookings/skeletons/BookingStepsSkeleton'
import BookLoadingBody from '@/components/bookings/skeletons/BookLoadingBody'

export default function BookLoading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <PageHeaderSkeleton description={false} />
      <BookingStepsSkeleton />
      <div className="bg-sand pt-6 pb-10 md:pt-10 md:pb-16">
        <Container>
          <BookLoadingBody />
        </Container>
      </div>
    </div>
  )
}
