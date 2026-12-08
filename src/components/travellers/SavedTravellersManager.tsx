'use client'

import { useState, useTransition } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-stone" aria-live="polite">
          {travellers.length} of {limit} saved
        </p>
        <Button
          type="button"
          size="sm"
          disabled={atLimit}
          onClick={() => openEditor({ mode: 'add' })}
        >
          <Plus size={16} aria-hidden="true" />
          Add traveller
        </Button>
      </div>

      {atLimit && <Alert variant="info">You have reached the limit of {limit} saved travellers. Delete one to add another.</Alert>}
      {!editing && error && <Alert>{error}</Alert>}

      {travellers.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center">
          <h2 className="font-display text-xl font-bold text-forest">No saved travellers yet</h2>
          <p className="mt-2 text-sm text-stone">
            Save the people you travel with once, then pick them in a click when you book.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {travellers.map((traveller) => {
            const summary = travellerSummary(fields, traveller.details)
            const confirming = confirmDeleteId === traveller.id
            return (
              <li
                key={traveller.id}
                className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(26,36,33,0.08)]"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-forest">{traveller.label}</p>
                  {summary && <p className="text-sm text-stone">{summary}</p>}
                </div>
                {confirming ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-forest">Are you sure?</span>
                    <Button
                      type="button"
                      size="sm"
                      disabled={pending}
                      onClick={() => remove(traveller.id)}
                    >
                      Yes, delete
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Edit ${traveller.label}`}
                      onClick={() => openEditor({ mode: 'edit', traveller })}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Delete ${traveller.label}`}
                      onClick={() => setConfirmDeleteId(traveller.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      Delete
                    </Button>
                  </div>
                )}
              </li>
            )
          })}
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
