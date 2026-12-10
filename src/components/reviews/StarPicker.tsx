'use client'

import { m } from 'framer-motion'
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
const RATING_WORDS = ['Poor', 'Fair', 'Good', 'Great', 'Loved it!']

const popVariants = {
  off: { scale: 1, rotate: 0 },
  on: { scale: [1, 1.45, 1], rotate: [0, -14, 0], transition: { duration: 0.4 } },
}

export default function StarPicker({ value, onChange, labelledBy, invalid, describedBy }: StarPickerProps) {
  const [hover, setHover] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const shown = hover || value

  function select(next: number) {
    const clamped = Math.min(5, Math.max(1, next))
    setHover(0)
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
    <div className="flex flex-wrap items-center gap-x-3">
      <div
        role="radiogroup"
        aria-labelledby={labelledBy}
        aria-required="true"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onPointerLeave={() => setHover(0)}
        className="flex"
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
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHover(star)}
            onKeyDown={(event) => onKeyDown(event, star)}
            className="cursor-pointer rounded-full p-2 transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2"
          >
            <m.span
              variants={popVariants}
              initial={false}
              animate={star <= value ? 'on' : 'off'}
              className="block"
            >
              <Star
                size={28}
                aria-hidden="true"
                className={cn(
                  'transition-colors',
                  star <= shown ? 'text-sunset fill-sunset' : 'text-stone/30'
                )}
              />
            </m.span>
          </button>
        ))}
      </div>
      <span aria-hidden="true" className="min-h-6 text-base font-semibold text-sunset-dark">
        {shown > 0 && RATING_WORDS[shown - 1]}
      </span>
    </div>
  )
}
