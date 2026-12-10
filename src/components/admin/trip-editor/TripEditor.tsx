'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useDeferredValue, useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import SectionAnchors from '@/components/admin/trip-editor/SectionAnchors'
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
import SegmentedTabs from '@/components/admin/SegmentedTabs'
import StickyActionBar from '@/components/admin/StickyActionBar'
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
const VIEWS: { id: View; label: string }[] = [
  { id: 'edit', label: 'Edit' },
  { id: 'preview', label: 'Preview' },
]
const SECTIONS = [
  { id: 'basics', label: 'Basics' },
  { id: 'media', label: 'Media' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'lists', label: 'Inclusions' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'departures', label: 'Departures' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'terms', label: 'Terms' },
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
      <SegmentedTabs
        idPrefix="editor"
        label="Editor view"
        tabs={VIEWS}
        value={view}
        onChange={setView}
        className="xl:hidden"
      />

      {formError && <Alert>{formError}</Alert>}

      <div className="grid items-start gap-8 xl:grid-cols-2">
        <div
          role="tabpanel"
          id="editor-panel-edit"
          aria-labelledby="editor-tab-edit"
          className={cn('space-y-6 max-xl:animate-fade-in-up', view === 'preview' && 'max-xl:hidden')}
        >
          <SectionAnchors sections={SECTIONS} />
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
          id="editor-panel-preview"
          aria-labelledby="editor-tab-preview"
          className={cn(
            'max-xl:animate-fade-in-up xl:sticky xl:top-24 xl:max-h-[calc(100dvh-7rem)] xl:overflow-y-auto xl:rounded-3xl',
            view === 'edit' && 'max-xl:hidden'
          )}
        >
          <TripPreview draft={previewDraft} />
        </div>
      </div>

      <StickyActionBar
        dirty={dirty}
        pending={pending}
        badge={trip && <Badge variant={trip.status === 'published' ? 'sunset' : 'stone'}>{trip.status}</Badge>}
        cancel={
          <Button
            href={LIST_PATH}
            variant="ghost"
            size="sm"
          >
            Cancel
          </Button>
        }
      >
        <Button type="button" variant="outline" size="sm" disabled={pending} onClick={() => submit('draft')}>
          Save draft
        </Button>
        <Button type="button" size="sm" loading={pending} onClick={() => submit('published')}>
          Save & publish
        </Button>
      </StickyActionBar>
    </form>
  )
}
