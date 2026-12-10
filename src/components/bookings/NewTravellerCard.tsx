'use client'

import { ChevronDown, Pencil, X } from 'lucide-react'
import { useId, useState } from 'react'
import Button from '@/components/ui/Button'
import FieldValueList from '@/components/forms/FieldValueList'
import TravellerAvatar from '@/components/travellers/TravellerAvatar'
import { travellerSummary } from '@/components/travellers/travellerSummary'
import { cn } from '@/lib/utils'
import { travellerDisplayName, type FieldDef, type FormValues } from '@/lib/forms/types'

interface NewTravellerCardProps {
  values: FormValues
  fields: FieldDef[]
  messages: string[]
  onEdit: () => void
  onRemove: () => void
}

// Accordion card for a traveller added to this booking: summary row opens the full answers and actions
export default function NewTravellerCard({ values, fields, messages, onEdit, onRemove }: NewTravellerCardProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const name = travellerDisplayName(values)
  const summary = travellerSummary(fields, values)
  const expanded = open || messages.length > 0

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-sunset bg-sunset/5">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-16 w-full cursor-pointer items-center gap-3 p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sunset"
      >
        <TravellerAvatar name={name} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-semibold text-forest">{name}</span>
          {summary && <span className="block text-sm text-stone">{summary}</span>}
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={cn('shrink-0 text-stone transition-transform duration-300 ease-out-expo', expanded && 'rotate-180')}
        />
      </button>
      {expanded && (
        <div id={panelId} className="animate-fade-in-up space-y-4 border-t border-sunset/20 p-4">
          <FieldValueList fields={fields} values={values} />
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Edit ${name}`}
              leadingIcon={<Pencil size={14} aria-hidden="true" />}
              onClick={onEdit}
            >
              Edit
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-label={`Remove ${name}`}
              leadingIcon={<X size={14} aria-hidden="true" />}
              onClick={onRemove}
            >
              Remove
            </Button>
          </div>
        </div>
      )}
      {messages.map((message) => (
        <p key={message} role="alert" className="px-4 pb-3 text-sm text-red-700">
          {message}
        </p>
      ))}
    </div>
  )
}
