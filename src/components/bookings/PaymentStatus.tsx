import { CheckCircle2, Clock, XCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import type { Booking } from '@/types/booking'

interface PaymentStatusProps {
  status: Booking['status']
  adminNote?: string | null
  transactionId?: string | null
}

const CONTENT = {
  payment_submitted: {
    icon: Clock,
    title: 'Thank you — we’re verifying your payment',
    body: 'Your seats are reserved while we check the transaction. You’ll get an email when your booking is confirmed.',
  },
  confirmed: {
    icon: CheckCircle2,
    title: 'Your booking is confirmed',
    body: 'We’ve verified your payment. A confirmation email is on its way.',
  },
  rejected: {
    icon: XCircle,
    title: 'We couldn’t verify this payment',
    body: 'Your seats have been released. If you think this is a mistake, please get in touch with us.',
  },
  cancelled: {
    icon: XCircle,
    title: 'This booking was cancelled',
    body: 'Your seats have been released.',
  },
  pending_payment: {
    icon: Clock,
    title: 'Awaiting payment',
    body: 'Complete your payment to hold your seats.',
  },
} as const

export default function PaymentStatus({ status, adminNote, transactionId }: PaymentStatusProps) {
  const { icon: Icon, title, body } = CONTENT[status]

  return (
    <div role="status" className="space-y-4 rounded-3xl bg-white p-6 text-center shadow-[0_20px_60px_rgba(26,36,33,0.12)] sm:p-8">
      <Icon size={44} className="mx-auto text-sunset" aria-hidden="true" />
      <h2 className="font-display text-2xl font-bold text-forest">{title}</h2>
      <p className="mx-auto max-w-sm text-sm text-stone">{body}</p>
      {transactionId && (
        <p className="text-sm text-stone">
          Transaction ID <span className="font-semibold text-forest">{transactionId}</span>
        </p>
      )}
      {status === 'rejected' && adminNote && (
        <p className="rounded-2xl bg-sand-dark px-4 py-3 text-left text-sm text-forest">
          <span className="block text-xs font-semibold uppercase tracking-wide text-stone">
            Note from our team
          </span>
          {adminNote}
        </p>
      )}
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/bookings" variant="primary" size="sm">
          My bookings
        </Button>
        {status === 'rejected' && (
          <Button href="/contact" variant="outline" size="sm">
            Contact us
          </Button>
        )}
      </div>
    </div>
  )
}
