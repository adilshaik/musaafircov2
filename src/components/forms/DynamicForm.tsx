import DynamicField from '@/components/forms/DynamicField'
import type { FieldErrors, FormState } from '@/components/forms/formValues'
import type { FieldDef } from '@/lib/forms/types'

interface DynamicFormProps {
  fields: FieldDef[]
  values: FormState
  errors?: FieldErrors
  idPrefix: string
  onChange: (name: string, value: string | boolean) => void
}

export default function DynamicForm({
  fields,
  values,
  errors,
  idPrefix,
  onChange,
}: DynamicFormProps) {
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <DynamicField
          key={field.name}
          field={field}
          value={values[field.name] ?? ''}
          error={errors?.[field.name]?.[0]}
          idPrefix={idPrefix}
          onChange={onChange}
        />
      ))}
    </div>
  )
}
