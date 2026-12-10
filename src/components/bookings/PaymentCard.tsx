'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { ShieldCheck, Smartphone } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import CopyField from '@/components/bookings/CopyField'
import HoldCountdown from '@/components/bookings/HoldCountdown'
import PaymentQr from '@/components/bookings/PaymentQr'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import PaymentStatus from '@/components/bookings/PaymentStatus'
import StepHeading from '@/components/bookings/StepHeading'
import { useNow } from '@/components/bookings/useNow'
import { submitPaymentAction } from '@/lib/bookings/actions'
import { BOOKING_HOLD_MINUTES } from '@/lib/bookings/departures'
import { paiseToRupees } from '@/lib/bookings/pricing'
import { formatPaise } from '@/lib/format'

interface PaymentCardProps {
  bookingId: string
  /** Paise. */
  total: number
  holdExpiresAt: string
  qrSrc: string
  placeholderSrc: string
  upiId: string
  payeeName: string
  rebookHref: string
}

const RUPEE_DECIMALS = 2

export default function PaymentCard({
  bookingId,
  total,
  holdExpiresAt,
  qrSrc,
  placeholderSrc,
  upiId,
  payeeName,
  rebookHref,
}: PaymentCardProps) {
  const [transactionId, setTransactionId] = useState('')
  const [error, setError] = useState<string>()
  const [idError, setIdError] = useState<string>()
  const [submitted, setSubmitted] = useState(false)
  const [pending, startTransition] = useTransition()
  const now = useNow()
  const statusRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (!submitted) return
    const el = statusRef.current
    el?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
    el?.focus({ preventScroll: true })
  }, [submitted, reduce])

  if (submitted) {
    return (
      <div ref={statusRef} tabIndex={-1} className="scroll-mt-28 focus:outline-none">
        <PaymentStatus status="payment_submitted" transactionId={transactionId.trim().toUpperCase()} />
      </div>
    )
  }

  const expired = now !== null && new Date(holdExpiresAt).getTime() - now <= 0
  const rupees = paiseToRupees(total).toFixed(RUPEE_DECIMALS)
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${rupees}&cu=INR`

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setError(undefined)
    setIdError(undefined)
    startTransition(async () => {
      const result = await submitPaymentAction(bookingId, transactionId)
      if (result.ok) {
        setSubmitted(true)
        return
      }
      setError(result.error)
      setIdError(result.fieldErrors?.transactionId?.[0])
    })
  }

  return (
    <div className="space-y-6 rounded-3xl bg-white p-5 shadow-lift sm:p-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone">Pay the full amount</p>
        <p className="font-accent text-6xl leading-tight text-forest">{formatPaise(total)}</p>
        <p className="text-base text-stone sm:text-sm">to {payeeName}</p>
      </div>

      {expired ? (
        <Alert variant="info" className="animate-fade-in-up">
          Your {BOOKING_HOLD_MINUTES}-minute hold has ended. If you have already paid, enter your transaction ID
          and we will check seat availability; otherwise start a new booking.{' '}
          <Link href={rebookHref} className="font-semibold underline">
            Book again
          </Link>
        </Alert>
      ) : (
        <HoldCountdown holdExpiresAt={holdExpiresAt} />
      )}

      <section aria-label="Pay" className="space-y-4">
        <StepHeading step={1}>Pay with any UPI app</StepHeading>
        <Button
          href={upiLink}
          fullWidth
          size="lg"
          leadingIcon={<Smartphone size={20} aria-hidden="true" />}
          className="md:hidden"
        >
          Open UPI app
        </Button>
        <PaymentQr src={qrSrc} placeholderSrc={placeholderSrc} payeeName={payeeName} />
        <div className="grid gap-3 sm:grid-cols-2">
          <CopyField label="UPI ID" display={upiId} />
          <CopyField label="Amount" display={formatPaise(total)} copyValue={rupees} />
        </div>
      </section>

      <form onSubmit={submit} noValidate className="space-y-4">
        <StepHeading step={2}>Enter your transaction ID</StepHeading>
        {error && <Alert className="animate-fade-in-up">{error}</Alert>}
        <Input
          label="Transaction ID / UTR"
          id="payment-transaction-id"
          name="transactionId"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="e.g. 412345678901"
          hint="Shown in your UPI app after paying. We’ll verify it and email you."
          value={transactionId}
          onChange={(event) => setTransactionId(event.target.value)}
          error={idError}
        />
        <Button type="submit" size="lg" fullWidth disabled={transactionId.trim() === ''} loading={pending}>
          {pending ? 'Submitting…' : 'I’ve paid — submit'}
        </Button>
        <p className="flex items-center justify-center gap-1.5 text-sm text-stone">
          <ShieldCheck size={16} aria-hidden="true" className="text-emerald-600" />
          Your seats stay reserved while we verify
        </p>
      </form>
    </div>
  )
}
