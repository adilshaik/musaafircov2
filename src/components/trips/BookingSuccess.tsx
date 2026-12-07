import { CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'

interface BookingSuccessProps {
  bookingId?: string
}

const SHORT_ID_LENGTH = 8

export default function BookingSuccess({ bookingId }: BookingSuccessProps) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-[0_20px_60px_rgba(26,36,33,0.12)]">
      <CheckCircle2 size={48} className="mx-auto text-sunset" aria-hidden="true" />
      <h2 className="mt-4 font-display text-3xl font-bold text-forest">Request received</h2>
      {bookingId && (
        <p className="mt-2 text-sm text-stone">
          Booking reference{' '}
          <span className="font-semibold text-forest">
            {bookingId.slice(0, SHORT_ID_LENGTH).toUpperCase()}
          </span>
        </p>
      )}
      <p className="mx-auto mt-4 max-w-sm text-stone">
        Our team will review your request and reach out on your phone or email within 24 hours
        with payment details to confirm your seats.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/trips" variant="primary">
          Explore more trips
        </Button>
        <Button href="/" variant="outline">
          Back to home
        </Button>
      </div>
    </div>
  )
}
