'use client'

import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Textarea from '@/components/ui/Textarea'
import StarPicker from '@/components/reviews/StarPicker'
import StarRating from '@/components/reviews/StarRating'
import { submitReviewAction } from '@/lib/reviews/actions'

const MAX_BODY = 1000

interface ReviewFormProps {
  bookingId: string
}

export default function ReviewForm({ bookingId }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [body, setBody] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [error, setError] = useState<string>()
  const [done, setDone] = useState<number>()
  const [pending, startTransition] = useTransition()

  const ratingErrorId = `rating-error-${bookingId}`

  function submit() {
    setError(undefined)
    if (rating === 0) {
      setFieldErrors({ rating: ['Pick a star rating.'] })
      return
    }
    setFieldErrors({})
    startTransition(async () => {
      try {
        const result = await submitReviewAction({ bookingId, rating, body: body.trim() || undefined })
        if (result.ok) {
          setDone(rating)
          return
        }
        setError(result.error)
        setFieldErrors(result.fieldErrors ?? {})
      } catch {
        setError('Something went wrong. Please try again.')
      }
    })
  }

  if (done) {
    return (
      <div role="status" className="space-y-2 rounded-2xl bg-sand p-4">
        <p className="font-semibold text-forest">Thank you for your review!</p>
        <StarRating rating={done} size={16} />
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      noValidate
      className="space-y-4 rounded-2xl bg-sand p-4"
    >
      <div className="space-y-2">
        <p id={`rating-label-${bookingId}`} className="font-display text-lg font-bold text-forest">
          How was your trip?
        </p>
        <StarPicker
          value={rating}
          onChange={(value) => {
            setRating(value)
            setFieldErrors((errors) => Object.fromEntries(Object.entries(errors).filter(([key]) => key !== 'rating')))
          }}
          labelledBy={`rating-label-${bookingId}`}
          invalid={Boolean(fieldErrors.rating)}
          describedBy={fieldErrors.rating ? ratingErrorId : undefined}
        />
        {fieldErrors.rating && (
          <p id={ratingErrorId} role="alert" className="text-xs text-red-600">
            {fieldErrors.rating[0]}
          </p>
        )}
      </div>
      <div className="space-y-1">
        <Textarea
          id={`review-body-${bookingId}`}
          label="Share your experience (optional)"
          value={body}
          maxLength={MAX_BODY}
          onChange={(event) => setBody(event.target.value)}
          error={fieldErrors.body?.[0]}
        />
        <p className="text-right text-xs text-stone" aria-live="polite">
          {body.length}/{MAX_BODY}
        </p>
      </div>
      {error && <Alert>{error}</Alert>}
      <Button type="submit" size="sm" disabled={pending} aria-busy={pending}>
        {pending ? 'Submitting…' : 'Submit review'}
      </Button>
    </form>
  )
}
