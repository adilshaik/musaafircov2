import type { Metadata } from 'next'
import { Compass } from 'lucide-react'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Reveal from '@/components/motion/Reveal'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import Button from '@/components/ui/Button'
import BookingCard from '@/components/bookings/BookingCard'
import { requireUser } from '@/lib/auth/require-user'
import { listBookingsForUser } from '@/lib/bookings/queries'

export const metadata: Metadata = {
  title: 'My bookings',
  robots: { index: false },
}

export default async function BookingsPage() {
  const user = await requireUser('/bookings')
  const bookings = await listBookingsForUser(user.id)

  return (
    <>
      <PageHeader label="Safar" title="My bookings" />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow>
          {bookings.length === 0 ? (
            <Reveal variant="scale">
              <div className="rounded-3xl bg-white p-8 text-center shadow-soft">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-sunset/10 text-sunset-dark"
                >
                  <Compass size={32} />
                </span>
                <h2 className="font-display text-2xl font-bold text-forest">No bookings yet</h2>
                <p className="mt-2 text-base text-stone">When you book a trip, it will show up here.</p>
                <Button href="/trips" size="lg" className="mt-6">
                  Explore trips
                </Button>
              </div>
            </Reveal>
          ) : (
            <Stagger as="ul" className="space-y-5">
              {bookings.map((booking) => (
                <StaggerItem key={booking.id} as="li">
                  <BookingCard booking={booking} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </Container>
      </div>
    </>
  )
}
