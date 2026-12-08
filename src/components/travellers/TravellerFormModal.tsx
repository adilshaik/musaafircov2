'use client'

import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import Alert from '@/components/ui/Alert'
import DynamicForm from '@/components/forms/DynamicForm'
import type { FieldErrors, FormState } from '@/components/forms/formValues'
import { toFieldErrors } from '@/lib/form-errors'
import { buildSchema } from '@/lib/forms/schema'
import type { FieldDef } from '@/lib/forms/types'

interface TravellerFormModalProps {
  open: boolean
  title: string
  fields: FieldDef[]
  initialValues: FormState
  /** When set, shows a "Save to my profiles" checkbox starting at this value. */
  saveToProfile?: boolean
  submitLabel: string
  /** Errors reported by the server for this traveller, keyed by field name. */
  serverErrors?: FieldErrors
  error?: string
  pending?: boolean
  onSubmit: (values: FormState, save: boolean) => void
  onClose: () => void
}

type TravellerFormBodyProps = Omit<TravellerFormModalProps, 'open' | 'title'>

function TravellerFormBody({
  fields,
  initialValues,
  saveToProfile,
  submitLabel,
  serverErrors,
  error,
  pending = false,
  onSubmit,
  onClose,
}: TravellerFormBodyProps) {
  const [values, setValues] = useState(initialValues)
  const [save, setSave] = useState(saveToProfile ?? false)
  const [localErrors, setLocalErrors] = useState<FieldErrors | null>(null)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const result = buildSchema(fields).safeParse(values)
    if (!result.success) {
      setLocalErrors(toFieldErrors(result.error))
      return
    }
    setLocalErrors(null)
    onSubmit(values, save)
  }

  const errors = localErrors ?? serverErrors

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && <Alert>{error}</Alert>}
      <DynamicForm
        fields={fields}
        values={values}
        errors={errors}
        idPrefix="traveller-form"
        onChange={(name, value) => setValues((prev) => ({ ...prev, [name]: value }))}
      />
      {saveToProfile !== undefined && (
        <label className="flex items-center gap-3 text-sm font-semibold text-forest">
          <input
            type="checkbox"
            checked={save}
            onChange={(event) => setSave(event.target.checked)}
            className="size-4 accent-sunset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset"
          />
          Save to my profiles
        </label>
      )}
      {errors && Object.keys(errors).length > 0 && (
        <Alert>Please fix the highlighted fields.</Alert>
      )}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending} aria-busy={pending}>
          {pending ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}

export default function TravellerFormModal({ open, title, ...body }: TravellerFormModalProps) {
  return (
    <Modal open={open} onClose={body.onClose} title={title}>
      <TravellerFormBody {...body} />
    </Modal>
  )
}
