'use client'

import { useEffect, useState, useTransition } from 'react'
import Link from 'next/link'
import { Check, Copy } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import PaymentQr from '@/components/bookings/PaymentQr'
import PaymentStatus from '@/components/bookings/PaymentStatus'
import { useNow } from '@/components/bookings/useNow'
import { submitPaymentAction } from '@/lib/bookings/actions'
import { formatDateTime, formatPaise } from '@/lib/format'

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

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_RESET_MS = 2000
const SECONDS_PER_MINUTE = 60

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE)
  const seconds = totalSeconds % SECONDS_PER_MINUTE
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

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
  const [copy, setCopy] = useState<CopyState>('idle')
  const [pending, startTransition] = useTransition()
  const now = useNow()

  useEffect(() => {
    if (copy === 'idle') return
    const timer = setTimeout(() => setCopy('idle'), COPY_RESET_MS)
    return () => clearTimeout(timer)
  }, [copy])

  if (submitted) return <PaymentStatus status="payment_submitted" transactionId={transactionId.trim().toUpperCase()} />

  const remaining = now === null ? null : new Date(holdExpiresAt).getTime() - now
  const expired = remaining !== null && remaining <= 0

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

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
    <div className="space-y-6 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.12)] sm:p-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-wider text-stone">Pay the full amount</p>
        <p className="font-accent text-5xl text-forest">{formatPaise(total)}</p>
        <p className="mt-1 text-sm text-stone">to {payeeName}</p>
      </div>

      <PaymentQr src={qrSrc} placeholderSrc={placeholderSrc} payeeName={payeeName} />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sand-dark px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs text-stone">UPI ID</p>
          <p className="break-all font-semibold text-forest">{upiId}</p>
        </div>
        <Button type="button" size="sm" variant="outline" onClick={copyUpiId}>
          {copy === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copy === 'copied' ? 'Copied' : 'Copy'}
        </Button>
        <p role="status" className="sr-only">
          {copy === 'copied' && 'UPI ID copied'}
          {copy === 'failed' && 'Could not copy. Please select the UPI ID manually.'}
        </p>
      </div>
      {copy === 'failed' && <Alert>Could not copy automatically. Please select the UPI ID and copy it.</Alert>}

      {expired ? (
        <Alert variant="info">
          Your 30-minute hold has ended. If you have already paid, enter your transaction ID and we will check
          seat availability; otherwise start a new booking.{' '}
          <Link href={rebookHref} className="font-semibold underline">
            Book again
          </Link>
        </Alert>
      ) : (
        <p className="text-sm text-stone">
          Seats are held until <span className="font-semibold text-forest">{formatDateTime(holdExpiresAt)}</span>
          {remaining !== null && (
            <>
              {' '}
              (<time className="font-semibold text-forest">{formatRemaining(remaining)}</time> left)
            </>
          )}
          .
        </p>
      )}
      <form onSubmit={submit} noValidate className="space-y-4">
        {error && <Alert>{error}</Alert>}
        <Input
          label="Transaction ID / UTR"
          id="payment-transaction-id"
          name="transactionId"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="e.g. 412345678901"
          value={transactionId}
          onChange={(event) => setTransactionId(event.target.value)}
          error={idError}
        />
        <p className="text-xs text-stone">
          After paying in your UPI app, enter the transaction ID shown there. We’ll verify it and email you.
        </p>
        <Button type="submit" size="lg" fullWidth disabled={pending || transactionId.trim() === ''} aria-busy={pending}>
          {pending ? 'Submitting…' : 'I’ve paid — submit'}
        </Button>
      </form>
    </div>
  )
}
