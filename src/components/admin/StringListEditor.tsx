import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import RowControls from '@/components/admin/RowControls'
import { errorOf, listErrorOf, type FieldErrors } from '@/components/admin/fieldErrors'
import { moveItem, removeAt, updateAt } from '@/components/admin/listOps'

interface StringListEditorProps {
  /** Error key prefix and id prefix, e.g. "inclusions". */
  name: string
  label: string
  /** Singular noun for accessible names and the add button, e.g. "inclusion". */
  noun: string
  items: string[]
  onChange: (items: string[]) => void
  errors: FieldErrors
  hint?: string
  placeholder?: string
  multiline?: boolean
  /** Rendered under each row, e.g. a live preview. */
  renderExtra?: (item: string, index: number) => React.ReactNode
}

export default function StringListEditor({
  name,
  label,
  noun,
  items,
  onChange,
  errors,
  hint,
  placeholder,
  multiline = false,
  renderExtra,
}: StringListEditorProps) {
  const listError = listErrorOf(errors, name)

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-forest">{label}</legend>
      {hint && <p className="text-sm text-stone">{hint}</p>}
      {items.length === 0 && <p className="text-sm text-stone">Nothing added yet.</p>}
      <ul className="space-y-3">
        {items.map((item, index) => {
          const fieldProps = {
            id: `${name}.${index}`,
            'aria-label': `${noun} ${index + 1}`,
            value: item,
            placeholder,
            error: errorOf(errors, `${name}.${index}`),
          }
          return (
            <li key={index} className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-2">
                <div className="min-w-0 flex-1">
                  {multiline ? (
                    <Textarea
                      {...fieldProps}
                      rows={3}
                      onChange={(event) => onChange(updateAt(items, index, event.target.value))}
                    />
                  ) : (
                    <Input
                      {...fieldProps}
                      onChange={(event) => onChange(updateAt(items, index, event.target.value))}
                    />
                  )}
                </div>
                <RowControls
                  noun={noun}
                  index={index}
                  count={items.length}
                  onMove={(offset) => onChange(moveItem(items, index, offset))}
                  onRemove={() => onChange(removeAt(items, index))}
                />
              </div>
              {renderExtra?.(item, index)}
            </li>
          )
        })}
      </ul>
      {listError && (
        <p role="alert" className="text-sm text-red-700">
          {listError}
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="max-sm:w-full"
        leadingIcon={<Plus size={16} aria-hidden="true" />}
        onClick={() => onChange([...items, ''])}
      >
        Add {noun}
      </Button>
    </fieldset>
  )
}
