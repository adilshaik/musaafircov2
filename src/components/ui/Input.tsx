import { InputHTMLAttributes, forwardRef, useId } from 'react'
import { cn } from '@/lib/utils'
import FieldMessage from '@/components/ui/FieldMessage'
import { fieldClasses, labelClasses } from '@/components/ui/fieldStyles'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const autoId = useId()
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-') ?? autoId
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className={labelClasses}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={fieldClasses(error, cn('min-h-12 py-3', className))}
          {...props}
        />
        <FieldMessage id={inputId} error={error} hint={hint} />
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
