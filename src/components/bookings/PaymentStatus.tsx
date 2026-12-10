import Button from '@/components/ui/Button'
import StatusIcon from '@/components/bookings/StatusIcon'
import StatusTimeline from '@/components/bookings/StatusTimeline'
import type { Booking } from '@/types/booking'

interface PaymentStatusProps {
  status: Booking['status']
  adminNote?: string | null
  transactionId?: string | null
}

const CONTENT = {
  payment_submitted: {
    title: 'Thank you — we’re verifying your payment',
    body: 'Your seats are reserved while we check the transaction. You’ll get an email when your booking is confirmed.',
  },
  confirmed: {
    title: 'Your booking is confirmed',
    body: 'We’ve verified your payment. A confirmation email is on its way.',
  },
  rejected: {
    title: 'We couldn’t verify this payment',
    body: 'Your seats have been released. If you think this is a mistake, please get in touch with us.',
  },
  cancelled: {
    title: 'This booking was cancelled',
    body: 'Your seats have been released.',
  },
  pending_payment: {
    title: 'Awaiting payment',
    body: 'Complete your payment to hold your seats.',
  },
} as const

export default function PaymentStatus({ status, adminNote, transactionId }: PaymentStatusProps) {
  const { title, body } = CONTENT[status]

  return (
    <div role="status" className="space-y-6 rounded-3xl bg-white p-6 text-center shadow-lift sm:p-8">
      <StatusIcon status={status} />
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-bold text-forest">{title}</h2>
        <p className="mx-auto max-w-sm text-base text-stone sm:text-sm">{body}</p>
      </div>
      <StatusTimeline status={status} />
      {transactionId && (
        <p className="rounded-2xl bg-sand-dark px-4 py-3 text-sm text-stone">
          Transaction ID <span className="break-all font-semibold text-forest">{transactionId}</span>
        </p>
      )}
      {status === 'rejected' && adminNote && (
        <p className="rounded-2xl bg-sand-dark px-4 py-3 text-left text-base text-forest sm:text-sm">
          <span className="block text-xs font-semibold uppercase tracking-wide text-stone">
            Note from our team
          </span>
          {adminNote}
        </p>
      )}
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/bookings" variant="primary" fullWidth className="sm:w-auto">
          My bookings
        </Button>
        {status === 'rejected' && (
          <Button href="/contact" variant="outline" fullWidth className="sm:w-auto">
            Contact us
          </Button>
        )}
      </div>
    </div>
  )
}
