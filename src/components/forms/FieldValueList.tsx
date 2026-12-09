import { formatFieldValue } from '@/components/forms/formValues'
import type { FieldDef, FormValues } from '@/lib/forms/types'

interface FieldValueListProps {
  fields: FieldDef[]
  values: FormValues
}

export default function FieldValueList({ fields, values }: FieldValueListProps) {
  return (
    <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.name} className="min-w-0">
          <dt className="text-xs text-stone">{field.label}</dt>
          <dd className="break-words font-semibold text-forest">
            {formatFieldValue(field, values[field.name])}
          </dd>
        </div>
      ))}
    </dl>
  )
}
