'use client'

import { Check, Eye, EyeOff } from 'lucide-react'
import { useId, useState, type InputHTMLAttributes } from 'react'
import FieldMessage from '@/components/ui/FieldMessage'
import { fieldClasses, labelClasses } from '@/components/ui/fieldStyles'

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  label: string
  error?: string
  hint?: string
  /** Shows a green check beside the label, e.g. when a confirmation matches. */
  valid?: boolean
}

// Password input with a 44px show/hide toggle; the toggle never submits the form
export default function PasswordField({ label, error, hint, valid = false, id, ...inputProps }: PasswordFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const [visible, setVisible] = useState(false)

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className={labelClasses}>
          {label}
        </label>
        {valid && (
          <span className="flex animate-fade-in-up items-center gap-1 text-sm font-medium text-emerald-700">
            <Check size={14} aria-hidden="true" />
            Matches
          </span>
        )}
      </div>
      <div className="relative">
        <input
          {...inputProps}
          id={inputId}
          type={visible ? 'text' : 'password'}
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={fieldClasses(error, 'min-h-12 py-3 pr-14')}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label="Show password"
          aria-pressed={visible}
          className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone transition-colors hover:bg-sand-dark hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
        >
          {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
        </button>
      </div>
      <FieldMessage id={inputId} error={error} hint={hint} />
    </div>
  )
}
