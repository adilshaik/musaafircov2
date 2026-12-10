import { SelectHTMLAttributes, forwardRef, useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import FieldMessage from '@/components/ui/FieldMessage'
import { fieldClasses, labelClasses } from '@/components/ui/fieldStyles'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, className, id, children, ...props }, ref) => {
    const autoId = useId()
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-') ?? autoId
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className={labelClasses}>
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
            className={fieldClasses(
              error,
              cn('min-h-12 cursor-pointer appearance-none py-3 pr-11', className)
            )}
            {...props}
          >
            {children}
          </select>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone"
          />
        </div>
        <FieldMessage id={selectId} error={error} hint={hint} />
      </div>
    )
  }
)

Select.displayName = 'Select'
export default Select
