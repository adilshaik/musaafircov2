'use client'

import { useRef, useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import DynamicField from '@/components/forms/DynamicField'
import DynamicForm from '@/components/forms/DynamicForm'
import FormSection from '@/components/forms/FormSection'
import { errorsUnder, toFormState, type FieldErrors, type FormState } from '@/components/forms/formValues'
import PriceCard from '@/components/bookings/PriceCard'
import TravellerSelector from '@/components/bookings/TravellerSelector'
import TermsAgreement from '@/components/bookings/TermsAgreement'
import type { SelectedTraveller } from '@/components/bookings/bookingSelection'
import TravellerFormModal from '@/components/travellers/TravellerFormModal'
import { MAX_TRAVELLERS_PER_BOOKING } from '@/lib/bookings/departures'
import { createBookingAction } from '@/lib/bookings/actions'
import { computePricing } from '@/lib/bookings/pricing'
import { TRAVELLER_NAME_FIELD, type BookingTerms, type FieldDef } from '@/lib/forms/types'
import type { BookingQuote, SavedTraveller } from '@/types/booking'

interface BookingFormProps {
  /** Price and availability for one traveller; the live total is derived from it. */
  quote: BookingQuote
  userName: string
  savedTravellers: SavedTraveller[]
  travellerFields: FieldDef[]
  tripFields: FieldDef[]
  terms: BookingTerms
}

interface PanelState {
  /** Set when editing a traveller already added to this booking. */
  editingKey?: string
  initialValues: FormState
  save: boolean
}

const TERMS_ERROR = 'You must accept the terms to continue.'

export default function BookingForm({
  quote,
  userName,
  savedTravellers,
  travellerFields,
  tripFields,
  terms,
}: BookingFormProps) {
  const [selected, setSelected] = useState<SelectedTraveller[]>([])
  const [panel, setPanel] = useState<PanelState | null>(null)
  const [tripValues, setTripValues] = useState(() => toFormState(tripFields))
  const [accepted, setAccepted] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()
  const addedCount = useRef(0)

  const maxTravellers = Math.min(MAX_TRAVELLERS_PER_BOOKING, quote.seatsLeft)
  const pricing = computePricing({
    unitPrice: quote.unitPrice,
    travellers: selected.length,
    tiers: quote.tiers,
    gstPercent: quote.gstPercent,
  })

  const changeSelection = (next: SelectedTraveller[]) => {
    setSelected(next)
    setFieldErrors({})
    setError(undefined)
  }

  const toggleSaved = (id: string) => {
    const exists = selected.some((entry) => entry.key === id)
    changeSelection(
      exists ? selected.filter((entry) => entry.key !== id) : [...selected, { key: id, kind: 'saved', id }]
    )
  }

  const openAdd = (prefill: FormState = {}) =>
    setPanel({ initialValues: { ...toFormState(travellerFields), ...prefill }, save: true })

  const openEdit = (key: string) => {
    const entry = selected.find((candidate) => candidate.key === key)
    if (entry?.kind !== 'new') return
    setPanel({ editingKey: key, initialValues: entry.values, save: entry.save })
  }

  const submitPanel = (values: FormState, save: boolean) => {
    if (panel?.editingKey) {
      changeSelection(
        selected.map((entry) => (entry.key === panel.editingKey ? { key: entry.key, kind: 'new', values, save } : entry))
      )
    } else {
      addedCount.current += 1
      changeSelection([...selected, { key: `new-${addedCount.current}`, kind: 'new', values, save }])
    }
    setPanel(null)
  }

  const editingIndex = selected.findIndex((entry) => entry.key === panel?.editingKey)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!accepted) {
      setFieldErrors({ termsAccepted: [TERMS_ERROR] })
      return
    }
    setError(undefined)
    setFieldErrors({})
    startTransition(async () => {
      const result = await createBookingAction({
        tripSlug: quote.tripSlug,
        departureId: quote.departureId,
        travellers: selected.map((entry) =>
          entry.kind === 'saved'
            ? { savedTravellerId: entry.id }
            : { details: entry.values, save: entry.save }
        ),
        tripAnswers: tripValues,
        termsAccepted: true,
      })
      setError(result.error)
      setFieldErrors(result.fieldErrors ?? {})
    })
  }

  const hasFieldErrors = Object.keys(fieldErrors).length > 0

  return (
    <>
      <form onSubmit={submit} noValidate className="grid items-start gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <FormSection
            title="Travellers"
            description="Choose who is travelling. You are not added automatically."
          >
            <TravellerSelector
              savedTravellers={savedTravellers}
              selected={selected}
              fields={travellerFields}
              errors={fieldErrors}
              maxTravellers={maxTravellers}
              onToggleSaved={toggleSaved}
              onAdd={() => openAdd()}
              onAddMyself={() => openAdd({ [TRAVELLER_NAME_FIELD]: userName })}
              onEdit={openEdit}
              onRemove={(key) => changeSelection(selected.filter((entry) => entry.key !== key))}
            />
          </FormSection>

          {tripFields.length > 0 && (
            <FormSection title="Trip questions">
              <DynamicForm
                fields={tripFields}
                values={tripValues}
                errors={errorsUnder(fieldErrors, 'tripAnswers')}
                idPrefix="trip-question"
                onChange={(name, value) => setTripValues((prev) => ({ ...prev, [name]: value }))}
              />
            </FormSection>
          )}

          <FormSection title="Terms and agreement">
            <TermsAgreement terms={terms}>
              <DynamicField
                field={{ type: 'checkbox', name: 'termsAccepted', label: terms.agreementLabel, required: true }}
                value={accepted}
                error={fieldErrors.termsAccepted?.[0]}
                idPrefix="booking"
                onChange={(_, value) => setAccepted(value === true)}
              />
            </TermsAgreement>
          </FormSection>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <PriceCard
            tripTitle={quote.tripTitle}
            departureLabel={quote.departureLabel}
            travellers={selected.length}
            pricing={pricing}
            tiers={quote.tiers}
            maxTravellers={maxTravellers}
          />
          {error && <Alert>{error}</Alert>}
          {hasFieldErrors && !error && <Alert>Please fix the highlighted fields.</Alert>}
          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={selected.length === 0 || pending}
            aria-busy={pending}
          >
            {pending ? 'Creating your booking…' : 'Continue to payment'}
          </Button>
        </aside>
      </form>

      <TravellerFormModal
        open={panel !== null}
        title={panel?.editingKey ? 'Edit traveller' : 'Add traveller'}
        fields={travellerFields}
        initialValues={panel?.initialValues ?? toFormState(travellerFields)}
        saveToProfile={panel?.save ?? true}
        submitLabel={panel?.editingKey ? 'Update traveller' : 'Add to booking'}
        serverErrors={editingIndex >= 0 ? errorsUnder(fieldErrors, `travellers.${editingIndex}`) : undefined}
        onSubmit={submitPanel}
        onClose={() => setPanel(null)}
      />
    </>
  )
}
