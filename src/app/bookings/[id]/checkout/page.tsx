import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import OrderSummary from '@/components/bookings/OrderSummary'
import PaymentCard from '@/components/bookings/PaymentCard'
import PaymentStatus from '@/components/bookings/PaymentStatus'
import { PAYMENT_DETAILS, PAYMENT_QR_PLACEHOLDER_SRC } from '@/data/payment'
import { requireUser } from '@/lib/auth/require-user'
import { getBookingForUser } from '@/lib/bookings/queries'

interface CheckoutPageProps {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false },
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { id } = await params
  const user = await requireUser(`/bookings/${id}/checkout`)
  const booking = await getBookingForUser(id, user.id)
  if (!booking) notFound()

  const awaitingPayment = booking.status === 'pending_payment'

  return (
    <>
      <PageHeader label="Checkout" title={awaitingPayment ? 'Complete your payment' : 'Your booking'} />
      <div className="bg-sand py-10 md:py-16">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <OrderSummary booking={booking} />
            {awaitingPayment && booking.holdExpiresAt ? (
              <PaymentCard
                bookingId={booking.id}
                total={booking.total}
                holdExpiresAt={booking.holdExpiresAt}
                qrSrc={PAYMENT_DETAILS.qrSrc}
                placeholderSrc={PAYMENT_QR_PLACEHOLDER_SRC}
                upiId={PAYMENT_DETAILS.upiId}
                payeeName={PAYMENT_DETAILS.payeeName}
                rebookHref={`/trips/${booking.tripSlug}/book`}
              />
            ) : (
              <PaymentStatus
                status={booking.status}
                adminNote={booking.adminNote}
                transactionId={booking.transactionId}
              />
            )}
          </div>
        </Container>
      </div>
    </>
  )
}
