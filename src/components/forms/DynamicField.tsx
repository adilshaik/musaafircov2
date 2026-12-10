import { ChevronDown } from 'lucide-react'
import ChoiceCard from '@/components/forms/ChoiceCard'
import FieldMessage from '@/components/ui/FieldMessage'
import { fieldClasses, labelClasses } from '@/components/ui/fieldStyles'
import type { FieldDef } from '@/lib/forms/types'

interface DynamicFieldProps {
  field: FieldDef
  value: string | boolean
  error?: string
  /** Keeps element ids unique when several forms are on one page. */
  idPrefix: string
  onChange: (name: string, value: string | boolean) => void
}

const AUTOCOMPLETE_BY_NAME: Record<string, string> = {
  fullName: 'name',
  phone: 'tel',
}

export default function DynamicField({
  field,
  value,
  error,
  idPrefix,
  onChange,
}: DynamicFieldProps) {
  const id = `${idPrefix}-${field.name}`
  const helpId = field.helpText ? `${id}-help` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined
  const invalid = error ? true : undefined

  const labelContent = (
    <>
      {field.label}
      {field.required && (
        <span aria-hidden="true" className="ml-0.5 text-sunset-dark">
          *
        </span>
      )}
      {field.required && <span className="sr-only"> (required)</span>}
    </>
  )

  const footer = (
    <>
      {field.helpText && (
        <p id={helpId} className="text-sm text-stone">
          {field.helpText}
        </p>
      )}
      <FieldMessage id={id} error={error} />
    </>
  )

  if (field.type === 'checkbox') {
    return (
      <div className="flex flex-col gap-1.5">
        <ChoiceCard
          type="checkbox"
          id={id}
          checked={value === true}
          onChange={(event) => onChange(field.name, event.target.checked)}
          invalid={Boolean(error)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
        >
          <span className="font-semibold">{labelContent}</span>
        </ChoiceCard>
        {footer}
      </div>
    )
  }

  if (field.type === 'radio') {
    return (
      <fieldset className="flex min-w-0 flex-col gap-2" aria-describedby={describedBy}>
        <legend className={`mb-1 ${labelClasses}`}>{labelContent}</legend>
        {field.options.map((option) => (
          <ChoiceCard
            key={option.value}
            type="radio"
            name={id}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(field.name, option.value)}
            invalid={Boolean(error)}
            aria-invalid={invalid}
            aria-describedby={describedBy}
          >
            {option.label}
          </ChoiceCard>
        ))}
        {footer}
      </fieldset>
    )
  }

  const controlClasses = fieldClasses(error, 'min-h-12 py-3')
  const stringValue = typeof value === 'string' ? value : ''
  const commonProps = {
    id,
    name: field.name,
    value: stringValue,
    required: field.required,
    'aria-invalid': invalid,
    'aria-describedby': describedBy,
    className: controlClasses,
  }

  let control: React.ReactNode
  switch (field.type) {
    case 'textarea':
      control = (
        <textarea
          {...commonProps}
          className={fieldClasses(error, 'min-h-28 resize-none py-3')}
          rows={4}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
    case 'select':
      control = (
        <div className="relative">
          <select
            {...commonProps}
            className={fieldClasses(error, 'min-h-12 cursor-pointer appearance-none py-3 pr-11')}
            onChange={(event) => onChange(field.name, event.target.value)}
          >
            <option value="">Select…</option>
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone"
          />
        </div>
      )
      break
    case 'number':
      control = (
        <input
          {...commonProps}
          placeholder={field.placeholder}
          type="number"
          inputMode="numeric"
          min={field.min}
          max={field.max}
          autoComplete="off"
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
    case 'tel':
      control = (
        <input
          {...commonProps}
          placeholder={field.placeholder}
          type="tel"
          inputMode="tel"
          autoComplete={AUTOCOMPLETE_BY_NAME[field.name] ?? 'off'}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
    case 'date':
      control = (
        <input
          {...commonProps}
          type="date"
          min={field.min}
          max={field.max}
          autoComplete="off"
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
    case 'text':
      control = (
        <input
          {...commonProps}
          placeholder={field.placeholder}
          type="text"
          maxLength={field.maxLength}
          autoComplete={AUTOCOMPLETE_BY_NAME[field.name] ?? 'off'}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClasses}>
        {labelContent}
      </label>
      {control}
      {footer}
    </div>
  )
}
