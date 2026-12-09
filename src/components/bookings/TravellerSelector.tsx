import { Pencil, Plus, UserRound, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { travellerSummary } from '@/components/travellers/travellerSummary'
import type { SelectedTraveller } from '@/components/bookings/bookingSelection'
import { errorsUnder, type FieldErrors } from '@/components/forms/formValues'
import { cn } from '@/lib/utils'
import { travellerDisplayName, type FieldDef } from '@/lib/forms/types'
import type { SavedTraveller } from '@/types/booking'

interface TravellerSelectorProps {
  savedTravellers: SavedTraveller[]
  selected: SelectedTraveller[]
  fields: FieldDef[]
  errors: FieldErrors
  maxTravellers: number
  onToggleSaved: (id: string) => void
  onAdd: () => void
  onAddMyself: () => void
  onEdit: (key: string) => void
  onRemove: (key: string) => void
}

const CARD_CLASSES = 'rounded-2xl border-2 p-4 transition-colors'

export default function TravellerSelector({
  savedTravellers,
  selected,
  fields,
  errors,
  maxTravellers,
  onToggleSaved,
  onAdd,
  onAddMyself,
  onEdit,
  onRemove,
}: TravellerSelectorProps) {
  const atCap = selected.length >= maxTravellers
  const newTravellers = selected.filter((entry) => entry.kind === 'new')

  const messagesFor = (key: string): string[] => {
    const index = selected.findIndex((entry) => entry.key === key)
    if (index < 0) return []
    const own = errors[`travellers.${index}`] ?? []
    const byField = Object.entries(errorsUnder(errors, `travellers.${index}`)).map(([name, messages]) => {
      const label = fields.find((field) => field.name === name)?.label ?? name
      return `${label}: ${messages[0]}`
    })
    return [...own, ...byField]
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-stone" aria-live="polite">
        {selected.length} of {maxTravellers} selected
        {atCap && ' — this is the most you can book on this departure.'}
      </p>

      {savedTravellers.length > 0 && (
        <fieldset className="space-y-3">
          <legend className="mb-1 text-sm font-semibold text-forest">Saved travellers</legend>
          <ul className="grid gap-3 sm:grid-cols-2">
            {savedTravellers.map((traveller) => {
              const checked = selected.some((entry) => entry.kind === 'saved' && entry.id === traveller.id)
              const summary = travellerSummary(fields, traveller.details)
              const messages = messagesFor(traveller.id)
              return (
                <li key={traveller.id}>
                  <label
                    className={cn(
                      CARD_CLASSES,
                      'flex items-start gap-3 has-focus-visible:ring-2 has-focus-visible:ring-sunset',
                      checked ? 'border-sunset bg-sunset/5' : 'border-stone/20 bg-white',
                      !checked && atCap ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-sunset/60'
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!checked && atCap}
                      onChange={() => onToggleSaved(traveller.id)}
                      className="mt-1 size-4 accent-sunset focus-visible:outline-none"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-forest">
                        {traveller.label}
                      </span>
                      {summary && <span className="block text-xs text-stone">{summary}</span>}
                    </span>
                  </label>
                  {messages.map((message) => (
                    <p key={message} role="alert" className="mt-1 text-xs text-red-600">
                      {message}
                    </p>
                  ))}
                </li>
              )
            })}
          </ul>
        </fieldset>
      )}

      {newTravellers.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-forest">Added for this booking</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {newTravellers.map((entry) => {
              const name = travellerDisplayName(entry.values)
              const summary = travellerSummary(fields, entry.values)
              const messages = messagesFor(entry.key)
              return (
                <li key={entry.key} className={cn(CARD_CLASSES, 'border-sunset bg-sunset/5')}>
                  <p className="truncate text-sm font-semibold text-forest">{name}</p>
                  {summary && <p className="text-xs text-stone">{summary}</p>}
                  <div className="mt-3 flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Edit ${name}`}
                      onClick={() => onEdit(entry.key)}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Remove ${name}`}
                      onClick={() => onRemove(entry.key)}
                    >
                      <X size={14} aria-hidden="true" />
                      Remove
                    </Button>
                  </div>
                  {messages.map((message) => (
                    <p key={message} role="alert" className="mt-2 text-xs text-red-600">
                      {message}
                    </p>
                  ))}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {errors.travellers?.map((message) => (
        <p key={message} role="alert" className="text-sm text-red-600">
          {message}
        </p>
      ))}

      <div className="flex flex-wrap gap-3">
        <Button type="button" variant="outline" size="sm" disabled={atCap} onClick={onAdd}>
          <Plus size={16} aria-hidden="true" />
          Add traveller
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={atCap} onClick={onAddMyself}>
          <UserRound size={16} aria-hidden="true" />
          Add myself
        </Button>
      </div>
    </div>
  )
}
