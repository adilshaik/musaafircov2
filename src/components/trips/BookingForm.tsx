'use client'

import { useActionState, useState } from 'react'
import type { Trip } from '@/types/trip'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Alert from '@/components/ui/Alert'
import SubmitButton from '@/components/ui/SubmitButton'
import DepartureOption from '@/components/trips/DepartureOption'
import BookingSuccess from '@/components/trips/BookingSuccess'
import { createBookingAction, type BookingFormState } from '@/lib/bookings/actions'
import { formatPrice } from '@/lib/utils'

const MAX_TRAVELLERS = 12

interface BookingFormUser {
  name: string
  email: string
}

interface BookingFormProps {
  trip: Trip
  user: BookingFormUser
}

interface BookingFields {
  phone: string
  emergencyContactName: string
  emergencyContactPhone: string
  notes: string
}

const initialState: BookingFormState = {}

const initialFields: BookingFields = {
  phone: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  notes: '',
}

export default function BookingForm({ trip, user }: BookingFormProps) {
  const [state, formAction] = useActionState(createBookingAction, initialState)
  const [departureId, setDepartureId] = useState(
    () => trip.dates.find((d) => d.slotsLeft > 0)?.id ?? ''
  )
  const [travellers, setTravellers] = useState('1')
  const [fields, setFields] = useState<BookingFields>(initialFields)

  if (state.ok) return <BookingSuccess bookingId={state.bookingId} />

  const selected = trip.dates.find((d) => d.id === departureId)
  const maxTravellers = Math.min(MAX_TRAVELLERS, selected?.slotsLeft ?? 1)
  const unitPrice = selected?.priceOverride ?? trip.basePrice
  const travellerCount = Number(travellers)
  const validCount =
    Number.isInteger(travellerCount) && travellerCount >= 1 && travellerCount <= maxTravellers

  const selectDeparture = (id: string) => {
    setDepartureId(id)
    const slots = trip.dates.find((d) => d.id === id)?.slotsLeft ?? 1
    if (Number(travellers) > slots) setTravellers(String(Math.min(MAX_TRAVELLERS, slots)))
  }

  const setField = (name: keyof BookingFields) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields((prev) => ({ ...prev, [name]: event.target.value }))

  const errors = state.fieldErrors

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-6 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.12)] sm:p-8"
    >
      <input type="hidden" name="tripSlug" value={trip.slug} />

      <p className="rounded-2xl bg-sand-dark px-4 py-3 text-sm text-stone">
        Booking as{' '}
        <span className="font-semibold text-forest">{user.name || user.email}</span>
        {user.name && <span> ({user.email})</span>}
      </p>

      {state.error && <Alert>{state.error}</Alert>}

      <fieldset className="space-y-3">
        <legend className="mb-1 text-sm font-semibold text-forest">Choose your batch</legend>
        {trip.dates.map((departure) => (
          <DepartureOption
            key={departure.id}
            departure={departure}
            price={departure.priceOverride ?? trip.basePrice}
            checked={departure.id === departureId}
            onSelect={selectDeparture}
          />
        ))}
        {errors?.departureId?.[0] && (
          <p className="text-xs text-red-500">{errors.departureId[0]}</p>
        )}
      </fieldset>

      <Input
        label="Number of travellers"
        name="travellers"
        type="number"
        inputMode="numeric"
        min={1}
        max={maxTravellers}
        value={travellers}
        onChange={(event) => setTravellers(event.target.value)}
        error={errors?.travellers?.[0]}
      />

      <Input
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="+91 98765 43210"
        value={fields.phone}
        onChange={setField('phone')}
        error={errors?.phone?.[0]}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Emergency contact name"
          name="emergencyContactName"
          value={fields.emergencyContactName}
          onChange={setField('emergencyContactName')}
          error={errors?.emergencyContactName?.[0]}
        />
        <Input
          label="Emergency contact phone"
          name="emergencyContactPhone"
          type="tel"
          value={fields.emergencyContactPhone}
          onChange={setField('emergencyContactPhone')}
          error={errors?.emergencyContactPhone?.[0]}
        />
      </div>

      <Textarea
        label="Notes (optional)"
        name="notes"
        placeholder="Dietary needs, medical conditions, anything we should know..."
        value={fields.notes}
        onChange={setField('notes')}
        error={errors?.notes?.[0]}
      />

      <div className="flex items-center justify-between border-t border-stone/10 pt-5">
        <span className="text-sm text-stone">Estimated total</span>
        <span className="font-accent text-3xl text-forest" aria-live="polite">
          {validCount ? formatPrice(travellerCount * unitPrice) : '—'}
        </span>
      </div>

      <SubmitButton pendingLabel="Sending request...">Request booking</SubmitButton>
    </form>
  )
}
