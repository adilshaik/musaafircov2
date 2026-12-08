import { cn } from '@/lib/utils'
import type { FieldDef } from '@/lib/forms/types'

interface DynamicFieldProps {
  field: FieldDef
  value: string | boolean
  error?: string
  /** Keeps element ids unique when several forms are on one page. */
  idPrefix: string
  onChange: (name: string, value: string | boolean) => void
}

const CONTROL_CLASSES =
  'w-full rounded-2xl border border-stone/30 bg-white px-4 py-3 text-forest placeholder:text-stone/60 focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition-all'
const ERROR_CONTROL_CLASSES = 'border-red-400 focus:ring-red-400'
const CHOICE_CLASSES =
  'size-4 shrink-0 accent-sunset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset'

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
        <p id={helpId} className="text-xs text-stone">
          {field.helpText}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </>
  )

  if (field.type === 'checkbox') {
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="flex items-start gap-3 text-sm font-semibold text-forest">
          <input
            id={id}
            type="checkbox"
            checked={value === true}
            onChange={(event) => onChange(field.name, event.target.checked)}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            className={cn(CHOICE_CLASSES, 'mt-0.5')}
          />
          <span>{labelContent}</span>
        </label>
        {footer}
      </div>
    )
  }

  if (field.type === 'radio') {
    return (
      <fieldset className="flex min-w-0 flex-col gap-2" aria-describedby={describedBy}>
        <legend className="mb-1 text-sm font-semibold text-forest">{labelContent}</legend>
        {field.options.map((option) => (
          <label
            key={option.value}
            className="flex items-start gap-3 text-sm text-forest"
          >
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(field.name, option.value)}
              className={cn(CHOICE_CLASSES, 'mt-0.5')}
            />
            <span>{option.label}</span>
          </label>
        ))}
        {footer}
      </fieldset>
    )
  }

  const controlClasses = cn(CONTROL_CLASSES, error && ERROR_CONTROL_CLASSES)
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
          rows={4}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )
      break
    case 'select':
      control = (
        <select
          {...commonProps}
          onChange={(event) => onChange(field.name, event.target.value)}
        >
          <option value="">Select…</option>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
      <label htmlFor={id} className="text-sm font-semibold text-forest">
        {labelContent}
      </label>
      {control}
      {footer}
    </div>
  )
}
