import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import RowControls from '@/components/admin/RowControls'
import { errorOf, listErrorOf } from '@/components/admin/fieldErrors'
import { moveItem, removeAt, updateAt } from '@/components/admin/listOps'
import { emptyDay, type DraftDay, type DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'
import { cn } from '@/lib/utils'

const STANDARD_MEALS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner']

export default function TripItinerarySection({ draft, onChange, errors }: DraftSectionProps) {
  const days = draft.itinerary
  const setDays = (itinerary: DraftDay[]) => onChange({ itinerary })
  const patchDay = (index: number, patch: Partial<DraftDay>) =>
    setDays(updateAt(days, index, { ...days[index], ...patch }))
  const listError = listErrorOf(errors, 'itinerary')

  return (
    <EditorSection id="itinerary" title="Itinerary" description="Days are numbered automatically in the order shown.">
      <ol className="space-y-4">
        {days.map((day, index) => {
          const mealOptions = [...STANDARD_MEALS, ...day.meals.filter((meal) => !STANDARD_MEALS.includes(meal))]
          return (
            <li key={index} className="space-y-4 rounded-2xl border border-stone/15 bg-sand/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-forest">Day {index + 1}</h3>
                <RowControls
                  noun="day"
                  index={index}
                  count={days.length}
                  onMove={(offset) => setDays(moveItem(days, index, offset))}
                  onRemove={() => setDays(removeAt(days, index))}
                />
              </div>
              <Input
                label="Title"
                id={`itinerary.${index}.title`}
                value={day.title}
                maxLength={150}
                onChange={(event) => patchDay(index, { title: event.target.value })}
                error={errorOf(errors, `itinerary.${index}.title`)}
              />
              <Textarea
                label="Description"
                id={`itinerary.${index}.description`}
                rows={4}
                value={day.description}
                maxLength={2000}
                onChange={(event) => patchDay(index, { description: event.target.value })}
                error={errorOf(errors, `itinerary.${index}.description`)}
              />
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-forest">Meals</legend>
                <div className="flex flex-wrap gap-2">
                  {mealOptions.map((meal) => {
                    const selected = day.meals.includes(meal)
                    return (
                      <label
                        key={meal}
                        className={cn(
                          'flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-95 focus-within:ring-2 focus-within:ring-sunset',
                          selected ? 'border-sunset bg-sunset text-white' : 'border-stone/30 bg-white text-forest'
                        )}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={selected}
                          onChange={() =>
                            patchDay(index, {
                              meals: selected ? day.meals.filter((m) => m !== meal) : [...day.meals, meal],
                            })
                          }
                        />
                        {meal}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
              <Input
                label="Stay"
                id={`itinerary.${index}.stay`}
                value={day.stay}
                maxLength={150}
                placeholder="Camp, homestay, hostel…"
                onChange={(event) => patchDay(index, { stay: event.target.value })}
                error={errorOf(errors, `itinerary.${index}.stay`)}
              />
            </li>
          )
        })}
      </ol>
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
        onClick={() => setDays([...days, emptyDay()])}
      >
        Add day
      </Button>
    </EditorSection>
  )
}
