import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import { errorOf } from '@/components/admin/fieldErrors'
import type { DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'
import { DIFFICULTIES, TRIP_TYPES } from '@/lib/admin/schemas/trip'

interface TripBasicsSectionProps extends DraftSectionProps {
  /** The slug cannot change once the trip exists. */
  slugLocked: boolean
}

const TYPE_LABELS: Record<(typeof TRIP_TYPES)[number], string> = {
  trek: 'Trek',
  weekend: 'Weekend',
  backpacking: 'Backpacking',
  roadtrip: 'Road trip',
}

const capitalise = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

export default function TripBasicsSection({ draft, onChange, errors, slugLocked }: TripBasicsSectionProps) {
  return (
    <EditorSection id="basics" title="Basics" description="The essentials shown in the hero and quick facts.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Title"
            id="title"
            value={draft.title}
            maxLength={120}
            onChange={(event) => onChange({ title: event.target.value })}
            error={errorOf(errors, 'title')}
          />
        </div>
        <div className="sm:col-span-2">
          {slugLocked ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-forest">Slug</span>
              <p className="rounded-2xl bg-sand px-4 py-3 text-stone">/trips/{draft.slug}</p>
            </div>
          ) : (
            <Input
              label="Slug (optional)"
              id="slug"
              value={draft.slug}
              maxLength={80}
              placeholder="Built from the title when left blank"
              onChange={(event) => onChange({ slug: event.target.value })}
              error={errorOf(errors, 'slug')}
            />
          )}
        </div>
        <Select
          label="Type"
          id="type"
          value={draft.type}
          onChange={(event) => onChange({ type: event.target.value as typeof draft.type })}
          error={errorOf(errors, 'type')}
        >
          {TRIP_TYPES.map((value) => (
            <option key={value} value={value}>
              {TYPE_LABELS[value]}
            </option>
          ))}
        </Select>
        <Select
          label="Difficulty"
          id="difficulty"
          value={draft.difficulty}
          onChange={(event) => onChange({ difficulty: event.target.value as typeof draft.difficulty })}
          error={errorOf(errors, 'difficulty')}
        >
          {DIFFICULTIES.map((value) => (
            <option key={value} value={value}>
              {capitalise(value)}
            </option>
          ))}
        </Select>
        <Input
          label="Region"
          id="region"
          value={draft.region}
          maxLength={80}
          placeholder="Himachal Pradesh"
          onChange={(event) => onChange({ region: event.target.value })}
          error={errorOf(errors, 'region')}
        />
        <Input
          label="Location"
          id="location"
          value={draft.location}
          maxLength={200}
          placeholder="Kasol, Parvati Valley"
          onChange={(event) => onChange({ location: event.target.value })}
          error={errorOf(errors, 'location')}
        />
        <Input
          label="Duration (days)"
          id="durationDays"
          type="number"
          inputMode="numeric"
          min={1}
          value={draft.durationDays}
          onChange={(event) => onChange({ durationDays: event.target.value })}
          error={errorOf(errors, 'durationDays')}
        />
        <Input
          label="Base price per traveller (₹)"
          id="basePrice"
          type="number"
          inputMode="numeric"
          min={1}
          value={draft.basePrice}
          onChange={(event) => onChange({ basePrice: event.target.value })}
          error={errorOf(errors, 'basePrice')}
        />
        <div className="sm:col-span-2">
          <Textarea
            label="Summary"
            id="summary"
            rows={5}
            value={draft.summary}
            maxLength={3000}
            onChange={(event) => onChange({ summary: event.target.value })}
            error={errorOf(errors, 'summary')}
          />
        </div>
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-forest">
        <input
          type="checkbox"
          checked={draft.featured}
          onChange={(event) => onChange({ featured: event.target.checked })}
          className="size-6 shrink-0 accent-sunset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
        />
        Feature on the home page
      </label>
    </EditorSection>
  )
}
