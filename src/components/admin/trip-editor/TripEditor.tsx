'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useDeferredValue, useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import TripBasicsSection from '@/components/admin/trip-editor/TripBasicsSection'
import TripDeparturesSection from '@/components/admin/trip-editor/TripDeparturesSection'
import TripFaqsSection from '@/components/admin/trip-editor/TripFaqsSection'
import TripItinerarySection from '@/components/admin/trip-editor/TripItinerarySection'
import TripListsSection from '@/components/admin/trip-editor/TripListsSection'
import TripMediaSection from '@/components/admin/trip-editor/TripMediaSection'
import TripPreview from '@/components/admin/trip-editor/TripPreview'
import TripPricingTermsSection from '@/components/admin/trip-editor/TripPricingTermsSection'
import {
  draftFromTrip,
  draftToInput,
  emptyDraft,
  type TripDraft,
} from '@/components/admin/trip-editor/tripDraft'
import { fieldErrorsFromZod, type FieldErrors } from '@/components/admin/fieldErrors'
import useUnsavedWarning from '@/components/admin/useUnsavedWarning'
import { tripInputSchema } from '@/lib/admin/schemas/trip'
import { createTripAction, updateTripAction } from '@/lib/admin/trip-actions'
import { cn } from '@/lib/utils'
import type { AdminTrip, TripStatus } from '@/types/trip'
import type { TermsTemplate } from '@/types/terms'

interface TripEditorProps {
  /** Omit to create a new trip. */
  trip?: AdminTrip
  templates: TermsTemplate[]
}

type View = 'edit' | 'preview'

const LIST_PATH = '/admin/trips'
const LEAVE_PROMPT = 'You have unsaved changes. Leave without saving?'
const VIEWS: { id: View; label: string }[] = [
  { id: 'edit', label: 'Edit' },
  { id: 'preview', label: 'Preview' },
]

function focusFirstInvalid() {
  requestAnimationFrame(() => {
    const field = document.querySelector<HTMLElement>('[aria-invalid="true"]')
    field?.scrollIntoView({ block: 'center' })
    field?.focus()
  })
}

export default function TripEditor({ trip, templates }: TripEditorProps) {
  const router = useRouter()
  const [initial] = useState(() => JSON.stringify(trip ? draftFromTrip(trip) : emptyDraft()))
  const [draft, setDraft] = useState<TripDraft>(() => JSON.parse(initial) as TripDraft)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [view, setView] = useState<View>('edit')
  const [done, setDone] = useState(false)
  const [pending, startTransition] = useTransition()
  const previewDraft = useDeferredValue(draft)

  const dirty = !done && JSON.stringify(draft) !== initial
  useUnsavedWarning(dirty)

  const patch = useCallback((change: Partial<TripDraft>) => setDraft((current) => ({ ...current, ...change })), [])

  const submit = (status: TripStatus) => {
    setFormError(undefined)
    const parsed = tripInputSchema.safeParse(draftToInput(draft, status))
    if (!parsed.success) {
      setErrors(fieldErrorsFromZod(parsed.error))
      setFormError('Some fields need attention. They are highlighted below.')
      setView('edit')
      focusFirstInvalid()
      return
    }
    setErrors({})
    startTransition(async () => {
      const result = trip ? await updateTripAction(trip.slug, parsed.data) : await createTripAction(parsed.data)
      if (result.ok) {
        setDone(true)
        router.push(LIST_PATH)
        return
      }
      setErrors(result.fieldErrors ?? {})
      setFormError(result.error ?? 'Some fields need attention. They are highlighted below.')
      if (result.fieldErrors) {
        setView('edit')
        focusFirstInvalid()
      }
    })
  }

  const sectionProps = { draft, onChange: patch, errors }

  return (
    <form noValidate onSubmit={(event) => event.preventDefault()} className="space-y-6">
      <div role="tablist" aria-label="Editor view" className="flex gap-2 xl:hidden">
        {VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={view === id}
            aria-controls={`panel-${id}`}
            onClick={() => setView(id)}
            className={cn(
              'flex-1 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
              view === id ? 'bg-forest text-sand' : 'bg-white text-forest'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {formError && <Alert>{formError}</Alert>}

      <div className="grid items-start gap-8 xl:grid-cols-2">
        <div
          role="tabpanel"
          id="panel-edit"
          aria-labelledby="tab-edit"
          className={cn('space-y-6', view === 'preview' && 'max-xl:hidden')}
        >
          <TripBasicsSection {...sectionProps} slugLocked={trip !== undefined} />
          <TripMediaSection {...sectionProps} />
          <TripItinerarySection {...sectionProps} />
          <TripListsSection {...sectionProps} />
          <TripFaqsSection {...sectionProps} />
          <TripDeparturesSection {...sectionProps} />
          <TripPricingTermsSection {...sectionProps} templates={templates} />
        </div>

        <div
          role="tabpanel"
          id="panel-preview"
          aria-labelledby="tab-preview"
          className={cn(
            'xl:sticky xl:top-24 xl:max-h-[calc(100dvh-7rem)] xl:overflow-y-auto xl:rounded-3xl',
            view === 'edit' && 'max-xl:hidden'
          )}
        >
          <TripPreview draft={previewDraft} />
        </div>
      </div>

      <div className="sticky bottom-0 z-30 -mx-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone/15 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <p className="flex items-center gap-2 text-sm text-stone" role="status">
          {trip && <Badge variant={trip.status === 'published' ? 'sunset' : 'stone'}>{trip.status}</Badge>}
          {dirty ? 'Unsaved changes' : 'No changes'}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            href={LIST_PATH}
            variant="ghost"
            size="sm"
            onClick={(event) => {
              if (dirty && !window.confirm(LEAVE_PROMPT)) event.preventDefault()
            }}
          >
            Cancel
          </Button>
          <Button type="button" variant="outline" size="sm" disabled={pending} onClick={() => submit('draft')}>
            {pending ? 'Saving…' : 'Save draft'}
          </Button>
          <Button type="button" size="sm" disabled={pending} aria-busy={pending} onClick={() => submit('published')}>
            {pending ? 'Saving…' : 'Save & publish'}
          </Button>
        </div>
      </div>
    </form>
  )
}
