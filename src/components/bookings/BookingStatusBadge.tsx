import Badge from '@/components/ui/Badge'
import { BOOKING_STATUS_LABELS } from '@/components/bookings/status'
import type { BookingStatus } from '@/types/booking'

interface BookingStatusBadgeProps {
  status: BookingStatus
  /** A pending booking whose hold lapsed reads "Hold expired" instead of "Awaiting payment". */
  holdExpired?: boolean
}

const VARIANTS = {
  pending_payment: 'sunset',
  payment_submitted: 'default',
  confirmed: 'forest',
  rejected: 'outline',
  cancelled: 'stone',
} as const

export default function BookingStatusBadge({ status, holdExpired = false }: BookingStatusBadgeProps) {
  const expired = status === 'pending_payment' && holdExpired
  return (
    <Badge variant={expired ? 'stone' : VARIANTS[status]}>
      {expired ? 'Hold expired' : BOOKING_STATUS_LABELS[status]}
    </Badge>
  )
}
