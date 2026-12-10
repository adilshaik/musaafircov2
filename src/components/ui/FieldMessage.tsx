import { AlertCircle } from 'lucide-react'

interface FieldMessageProps {
  id: string
  error?: string
  hint?: string
}

// Error (announced, animated) or hint text shown under a form field
export default function FieldMessage({ id, error, hint }: FieldMessageProps) {
  if (error) {
    return (
      <p
        id={`${id}-error`}
        role="alert"
        className="flex animate-fade-in-up items-start gap-1.5 text-sm text-red-700"
      >
        <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
        {error}
      </p>
    )
  }
  if (hint) {
    return (
      <p id={`${id}-hint`} className="text-sm text-stone">
        {hint}
      </p>
    )
  }
  return null
}
