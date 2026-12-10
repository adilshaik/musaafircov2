import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import RowControls from '@/components/admin/RowControls'
import { errorOf, listErrorOf } from '@/components/admin/fieldErrors'
import { moveItem, removeAt, updateAt } from '@/components/admin/listOps'
import type { DraftDeparture, DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'

const DAY_MS = 86_400_000

/** The last day of a trip that starts on `start` and runs `days` days, as YYYY-MM-DD. */
function endDateFor(start: string, days: number): string {
  const startMs = Date.parse(`${start}T00:00:00Z`)
  if (Number.isNaN(startMs) || !Number.isInteger(days) || days < 1) return ''
  return new Date(startMs + (days - 1) * DAY_MS).toISOString().slice(0, 10)
}

export default function TripDeparturesSection({ draft, onChange, errors }: DraftSectionProps) {
  const departures = draft.departures
  const setDepartures = (next: DraftDeparture[]) => onChange({ departures: next })
  const patch = (index: number, change: Partial<DraftDeparture>) =>
    setDepartures(updateAt(departures, index, { ...departures[index], ...change }))
  const listError = listErrorOf(errors, 'departures')

  const changeStart = (index: number, startDate: string) => {
    const current = departures[index]
    const endDate = current.endDate || endDateFor(startDate, Number(draft.durationDays))
    patch(index, { startDate, endDate })
  }

  return (
    <EditorSection
      id="departures"
      title="Departures"
      description="Dated batches travellers can book. A departure that already has bookings cannot be removed."
    >
      <ul className="space-y-4">
        {departures.map((departure, index) => {
          const key = `departures.${index}`
          return (
            <li key={departure.id ?? `new-${index}`} className="space-y-3 rounded-2xl border border-stone/15 bg-sand/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-forest">
                  Batch {index + 1}
                  {departure.id && <span className="ml-2 text-xs font-normal text-stone">ID {departure.id}</span>}
                </h3>
                <RowControls
                  noun="departure"
                  index={index}
                  count={departures.length}
                  onMove={(offset) => setDepartures(moveItem(departures, index, offset))}
                  onRemove={() => setDepartures(removeAt(departures, index))}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Start date"
                  id={`${key}.startDate`}
                  type="date"
                  value={departure.startDate}
                  onChange={(event) => changeStart(index, event.target.value)}
                  error={errorOf(errors, `${key}.startDate`)}
                />
                <Input
                  label="End date"
                  id={`${key}.endDate`}
                  type="date"
                  value={departure.endDate}
                  onChange={(event) => patch(index, { endDate: event.target.value })}
                  error={errorOf(errors, `${key}.endDate`)}
                />
                <Input
                  label="Seats"
                  id={`${key}.slotsTotal`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={departure.slotsTotal}
                  onChange={(event) => patch(index, { slotsTotal: event.target.value })}
                  error={errorOf(errors, `${key}.slotsTotal`)}
                />
                <Input
                  label="Price override (₹, optional)"
                  id={`${key}.priceOverride`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={departure.priceOverride}
                  placeholder="Uses the base price"
                  onChange={(event) => patch(index, { priceOverride: event.target.value })}
                  error={errorOf(errors, `${key}.priceOverride`)}
                />
              </div>
              {errorOf(errors, `${key}.id`) && (
                <p role="alert" className="text-sm text-red-700">
                  {errorOf(errors, `${key}.id`)}
                </p>
              )}
            </li>
          )
        })}
      </ul>
      {departures.length === 0 && <p className="text-sm text-stone">No departures yet. Travellers cannot book until you add one.</p>}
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
        onClick={() => setDepartures([...departures, { startDate: '', endDate: '', slotsTotal: '12', priceOverride: '' }])}
      >
        Add departure
      </Button>
    </EditorSection>
  )
}
