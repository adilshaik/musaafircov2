'use client'

import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Textarea from '@/components/ui/Textarea'
import { approveBookingAction, rejectBookingAction } from '@/lib/admin/actions'

interface BookingReviewActionsProps {
  bookingId: string
}

export default function BookingReviewActions({ bookingId }: BookingReviewActionsProps) {
  const [rejecting, setRejecting] = useState(false)
  const [note, setNote] = useState('')
  const [error, setError] = useState<string>()
  const [noteError, setNoteError] = useState<string>()
  const [outcome, setOutcome] = useState<string>()
  const [pending, startTransition] = useTransition()

  const run = (
    action: () => ReturnType<typeof approveBookingAction>,
    successMessage: string
  ) => {
    setError(undefined)
    setNoteError(undefined)
    startTransition(async () => {
      const result = await action()
      if (result.ok) {
        setOutcome(successMessage)
        return
      }
      setError(result.error)
      setNoteError(result.fieldErrors?.note?.[0])
    })
  }

  if (outcome) return <Alert variant="info">{outcome}</Alert>

  return (
    <div className="space-y-3">
      {error && <Alert>{error}</Alert>}
      {rejecting && (
        <Textarea
          label="Reason for rejection (shown to the customer)"
          id={`reject-note-${bookingId}`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={500}
          error={noteError}
        />
      )}
      <div className="flex flex-wrap gap-3">
        {!rejecting && (
          <Button
            type="button"
            size="sm"
            disabled={pending}
            aria-busy={pending}
            onClick={() => run(() => approveBookingAction(bookingId), 'Approved. The booking is now confirmed.')}
          >
            {pending ? 'Working…' : 'Approve'}
          </Button>
        )}
        {rejecting ? (
          <>
            <Button
              type="button"
              size="sm"
              disabled={pending}
              aria-busy={pending}
              onClick={() => run(() => rejectBookingAction(bookingId, note), 'Rejected. The booking is now closed.')}
            >
              {pending ? 'Working…' : 'Confirm rejection'}
            </Button>
            <Button type="button" size="sm" variant="ghost" disabled={pending} onClick={() => setRejecting(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button type="button" size="sm" variant="outline" disabled={pending} onClick={() => setRejecting(true)}>
            Reject
          </Button>
        )}
      </div>
    </div>
  )
}
