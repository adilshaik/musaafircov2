'use client'

import { useState, useTransition } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Pencil, Plus, Trash2, UsersRound } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import SeatMeter from '@/components/bookings/SeatMeter'
import TravellerAvatar from '@/components/travellers/TravellerAvatar'
import TravellerFormModal from '@/components/travellers/TravellerFormModal'
import { travellerSummary } from '@/components/travellers/travellerSummary'
import { toFormState, type FieldErrors } from '@/components/forms/formValues'
import {
  createTravellerAction,
  deleteTravellerAction,
  updateTravellerAction,
} from '@/lib/travellers/actions'
import type { FieldDef } from '@/lib/forms/types'
import type { SavedTraveller } from '@/types/booking'

interface SavedTravellersManagerProps {
  travellers: SavedTraveller[]
  fields: FieldDef[]
  limit: number
}

const CARD_SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const
const CARD_HIDDEN = { opacity: 0, scale: 0.94 }

type Editing = { mode: 'add' } | { mode: 'edit'; traveller: SavedTraveller }

export default function SavedTravellersManager({
  travellers,
  fields,
  limit,
}: SavedTravellersManagerProps) {
  const [editing, setEditing] = useState<Editing | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [error, setError] = useState<string>()
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>()
  const [pending, startTransition] = useTransition()

  const atLimit = travellers.length >= limit

  const openEditor = (next: Editing) => {
    setError(undefined)
    setFieldErrors(undefined)
    setEditing(next)
  }

  const save = (values: Record<string, string | boolean>) => {
    if (!editing) return
    startTransition(async () => {
      const result =
        editing.mode === 'add'
          ? await createTravellerAction(values)
          : await updateTravellerAction(editing.traveller.id, values)
      if (result.ok) {
        setEditing(null)
        return
      }
      setError(result.error)
      setFieldErrors(result.fieldErrors)
    })
  }

  const remove = (id: string) => {
    startTransition(async () => {
      const result = await deleteTravellerAction(id)
      setConfirmDeleteId(null)
      setError(result.ok ? undefined : result.error)
    })
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-3xl bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <p className="space-y-0.5" aria-live="polite">
            <span className="block font-accent text-3xl leading-none text-forest">
              {travellers.length}
              <span className="text-stone"> / {limit}</span>
            </span>
            <span className="block text-sm text-stone">travellers saved</span>
          </p>
          <Button
            type="button"
            disabled={atLimit}
            leadingIcon={<Plus size={18} aria-hidden="true" />}
            onClick={() => openEditor({ mode: 'add' })}
          >
            Add traveller
          </Button>
        </div>
        <SeatMeter filled={travellers.length / limit} low={atLimit} />
      </div>

      {atLimit && (
        <Alert variant="info" className="animate-fade-in-up">
          You have reached the limit of {limit} saved travellers. Delete one to add another.
        </Alert>
      )}
      {!editing && error && <Alert className="animate-fade-in-up">{error}</Alert>}

      {travellers.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-soft">
          <span
            aria-hidden="true"
            className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-sunset/10 text-sunset-dark"
          >
            <UsersRound size={30} />
          </span>
          <h2 className="font-display text-xl font-bold text-forest">No saved travellers yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-base text-stone sm:text-sm">
            Save the people you travel with once, then pick them in a click when you book.
          </p>
          <Button
            type="button"
            size="lg"
            className="mt-6"
            leadingIcon={<Plus size={18} aria-hidden="true" />}
            onClick={() => openEditor({ mode: 'add' })}
          >
            Add your first traveller
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence initial={false}>
            {travellers.map((traveller) => {
              const summary = travellerSummary(fields, traveller.details)
              const confirming = confirmDeleteId === traveller.id
              return (
                <m.li
                  key={traveller.id}
                  layout
                  initial={CARD_HIDDEN}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={CARD_HIDDEN}
                  transition={CARD_SPRING}
                  className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-soft"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <TravellerAvatar name={traveller.label} />
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-forest">{traveller.label}</p>
                      {summary && <p className="text-sm text-stone">{summary}</p>}
                    </div>
                  </div>
                  {confirming ? (
                    <div className="animate-fade-in-up space-y-3 rounded-2xl bg-red-50 p-3">
                      <p className="text-sm font-semibold text-red-800">Delete this traveller?</p>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          type="button"
                          size="sm"
                          loading={pending}
                          onClick={() => remove(traveller.id)}
                        >
                          Yes, delete
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        aria-label={`Edit ${traveller.label}`}
                        leadingIcon={<Pencil size={14} aria-hidden="true" />}
                        onClick={() => openEditor({ mode: 'edit', traveller })}
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Delete ${traveller.label}`}
                        leadingIcon={<Trash2 size={14} aria-hidden="true" />}
                        onClick={() => setConfirmDeleteId(traveller.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </m.li>
              )
            })}
          </AnimatePresence>
        </ul>
      )}

      <TravellerFormModal
        open={editing !== null}
        title={editing?.mode === 'edit' ? 'Edit traveller' : 'Add traveller'}
        fields={fields}
        initialValues={toFormState(fields, editing?.mode === 'edit' ? editing.traveller.details : undefined)}
        submitLabel="Save traveller"
        serverErrors={fieldErrors}
        error={error}
        pending={pending}
        onSubmit={save}
        onClose={() => setEditing(null)}
      />
    </div>
  )
}
