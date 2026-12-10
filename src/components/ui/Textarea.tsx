import { TextareaHTMLAttributes, forwardRef, useId } from 'react'
import { cn } from '@/lib/utils'
import FieldMessage from '@/components/ui/FieldMessage'
import { fieldClasses, labelClasses } from '@/components/ui/fieldStyles'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const autoId = useId()
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-') ?? autoId
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className={labelClasses}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
          rows={4}
          className={fieldClasses(error, cn('min-h-28 resize-none py-3', className))}
          {...props}
        />
        <FieldMessage id={textareaId} error={error} hint={hint} />
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
export default Textarea
