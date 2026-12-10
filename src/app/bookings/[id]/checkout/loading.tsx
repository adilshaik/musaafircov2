import Container from '@/components/layout/Container'
import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import BookingStepsSkeleton from '@/components/bookings/skeletons/BookingStepsSkeleton'
import OrderSummarySkeleton from '@/components/bookings/skeletons/OrderSummarySkeleton'
import PaymentCardSkeleton from '@/components/bookings/skeletons/PaymentCardSkeleton'

export default function CheckoutLoading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <PageHeaderSkeleton description={false} />
      <BookingStepsSkeleton />
      <div className="bg-sand pt-6 pb-10 md:pt-10 md:pb-16">
        <Container>
          <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
            <PaymentCardSkeleton />
            <div className="lg:order-first">
              <OrderSummarySkeleton />
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
