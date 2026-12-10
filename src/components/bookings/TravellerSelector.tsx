'use client'

import { AnimatePresence, m } from 'framer-motion'
import { Plus, UserRound } from 'lucide-react'
import Button from '@/components/ui/Button'
import ChoiceCard from '@/components/forms/ChoiceCard'
import NewTravellerCard from '@/components/bookings/NewTravellerCard'
import SeatMeter from '@/components/bookings/SeatMeter'
import TravellerAvatar from '@/components/travellers/TravellerAvatar'
import { travellerSummary } from '@/components/travellers/travellerSummary'
import type { SelectedTraveller } from '@/components/bookings/bookingSelection'
import { errorsUnder, type FieldErrors } from '@/components/forms/formValues'
import type { FieldDef } from '@/lib/forms/types'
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

const ENTER = { opacity: 0, scale: 0.96 }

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
    <div className="space-y-6">
      <div className="space-y-2 rounded-2xl bg-sand-dark p-4">
        <p className="flex items-baseline justify-between gap-3" aria-live="polite">
          <span className="text-base font-semibold text-forest">Travellers</span>
          <span className="font-accent text-3xl leading-none text-forest">
            {selected.length}
            <span className="text-stone"> / {maxTravellers}</span>
          </span>
        </p>
        <SeatMeter filled={selected.length / maxTravellers} low={atCap} />
        {atCap && (
          <p className="text-sm text-sunset-dark">This is the most you can book on this departure.</p>
        )}
      </div>

      {savedTravellers.length > 0 && (
        <fieldset className="space-y-3">
          <legend className="mb-2 text-sm font-semibold text-forest">Saved travellers</legend>
          <ul className="grid gap-3 sm:grid-cols-2">
            {savedTravellers.map((traveller) => {
              const checked = selected.some((entry) => entry.kind === 'saved' && entry.id === traveller.id)
              const summary = travellerSummary(fields, traveller.details)
              const messages = messagesFor(traveller.id)
              return (
                <li key={traveller.id}>
                  <ChoiceCard
                    type="checkbox"
                    checked={checked}
                    disabled={!checked && atCap}
                    onChange={() => onToggleSaved(traveller.id)}
                    invalid={messages.length > 0}
                  >
                    <span className="flex items-center gap-3">
                      <TravellerAvatar name={traveller.label} />
                      <span className="min-w-0">
                        <span className="block truncate text-base font-semibold text-forest">
                          {traveller.label}
                        </span>
                        {summary && <span className="block text-sm text-stone">{summary}</span>}
                      </span>
                    </span>
                  </ChoiceCard>
                  {messages.map((message) => (
                    <p key={message} role="alert" className="mt-1 text-sm text-red-700">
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
            <AnimatePresence initial={false}>
              {newTravellers.map((entry) => (
                <m.li
                  key={entry.key}
                  layout
                  initial={ENTER}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={ENTER}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="self-start"
                >
                  <NewTravellerCard
                    values={entry.values}
                    fields={fields}
                    messages={messagesFor(entry.key)}
                    onEdit={() => onEdit(entry.key)}
                    onRemove={() => onRemove(entry.key)}
                  />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      )}

      {errors.travellers?.map((message) => (
        <p key={message} role="alert" className="text-base text-red-700 sm:text-sm">
          {message}
        </p>
      ))}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          disabled={atCap}
          leadingIcon={<Plus size={18} aria-hidden="true" />}
          onClick={onAdd}
        >
          Add traveller
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={atCap}
          leadingIcon={<UserRound size={18} aria-hidden="true" />}
          onClick={onAddMyself}
        >
          Add myself
        </Button>
      </div>
    </div>
  )
}
