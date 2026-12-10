'use client'

import { useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarPickerProps {
  value: number
  onChange: (value: number) => void
  /** Id of the element that labels the group. */
  labelledBy: string
  invalid?: boolean
  /** Id of the error message element, when one is shown. */
  describedBy?: string
}

const STARS = [1, 2, 3, 4, 5]

export default function StarPicker({ value, onChange, labelledBy, invalid, describedBy }: StarPickerProps) {
  const [hover, setHover] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const shown = hover || value

  function select(next: number) {
    const clamped = Math.min(5, Math.max(1, next))
    onChange(clamped)
    refs.current[clamped - 1]?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent, star: number) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') select(star + 1)
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') select(star - 1)
    else if (event.key === 'Home') select(1)
    else if (event.key === 'End') select(5)
    else return
    event.preventDefault()
  }

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-required="true"
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onMouseLeave={() => setHover(0)}
      className="flex gap-1"
    >
      {STARS.map((star) => (
        <button
          key={star}
          ref={(el) => {
            refs.current[star - 1] = el
          }}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} out of 5 stars`}
          tabIndex={value === star || (value === 0 && star === 1) ? 0 : -1}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onKeyDown={(event) => onKeyDown(event, star)}
          className="rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2"
        >
          <Star
            size={28}
            aria-hidden="true"
            className={cn(
              'transition-colors',
              star <= shown ? 'text-sunset fill-sunset' : 'text-stone/30'
            )}
          />
        </button>
      ))}
    </div>
  )
}
