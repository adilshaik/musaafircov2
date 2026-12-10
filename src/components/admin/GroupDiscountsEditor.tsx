'use client'

import { useRef, useState, useTransition } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { setGroupDiscountsAction } from '@/lib/admin/actions'
import type { GroupDiscountTier } from '@/types/booking'

interface GroupDiscountsEditorProps {
  tripSlug: string
  tiers: GroupDiscountTier[]
}

interface TierRow {
  key: number
  minTravellers: string
  percent: string
}

const INCOMPLETE_ERROR = 'Enter both a traveller count and a percentage for every tier.'

export default function GroupDiscountsEditor({ tripSlug, tiers }: GroupDiscountsEditorProps) {
  const nextKey = useRef(tiers.length)
  const [rows, setRows] = useState<TierRow[]>(() =>
    tiers.map((tier, key) => ({
      key,
      minTravellers: String(tier.minTravellers),
      percent: String(tier.percent),
    }))
  )
  const [error, setError] = useState<string>()
  const [saved, setSaved] = useState(false)
  const [pending, startTransition] = useTransition()

  const update = (key: number, field: 'minTravellers' | 'percent', value: string) => {
    setSaved(false)
    setRows((prev) => prev.map((row) => (row.key === key ? { ...row, [field]: value } : row)))
  }

  const addRow = () => {
    setSaved(false)
    nextKey.current += 1
    setRows((prev) => [...prev, { key: nextKey.current, minTravellers: '', percent: '' }])
  }

  const removeRow = (key: number) => {
    setSaved(false)
    setRows((prev) => prev.filter((row) => row.key !== key))
  }

  const save = (event: React.FormEvent) => {
    event.preventDefault()
    setError(undefined)
    setSaved(false)
    const parsed = rows.map((row) => ({
      minTravellers: row.minTravellers.trim() === '' ? NaN : Number(row.minTravellers),
      percent: row.percent.trim() === '' ? NaN : Number(row.percent),
    }))
    if (parsed.some((tier) => Number.isNaN(tier.minTravellers) || Number.isNaN(tier.percent))) {
      setError(INCOMPLETE_ERROR)
      return
    }
    parsed.sort((a, b) => a.minTravellers - b.minTravellers)
    startTransition(async () => {
      const result = await setGroupDiscountsAction(tripSlug, parsed)
      if (result.ok) {
        setSaved(true)
        return
      }
      setError(result.error ?? Object.values(result.fieldErrors ?? {}).flat().join(' '))
    })
  }

  return (
    <form onSubmit={save} noValidate className="space-y-4">
      {rows.length === 0 && (
        <p className="text-sm text-stone">
          No group discounts are set, so every traveller pays the full price.
        </p>
      )}
      <ul className="space-y-3">
        {rows.map((row, index) => (
          <li key={row.key} className="grid grid-cols-2 gap-3 rounded-2xl bg-sand/60 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:bg-transparent sm:p-0">
            <Input
              label="From travellers"
              id={`tier-min-${row.key}`}
              type="number"
              inputMode="numeric"
              min={2}
              max={12}
              value={row.minTravellers}
              onChange={(event) => update(row.key, 'minTravellers', event.target.value)}
            />
            <Input
              label="Discount (%)"
              id={`tier-percent-${row.key}`}
              type="number"
              inputMode="decimal"
              min={0}
              max={90}
              step="0.01"
              value={row.percent}
              onChange={(event) => update(row.key, 'percent', event.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="col-span-2 sm:col-span-1"
              leadingIcon={<Trash2 size={16} aria-hidden="true" />}
              aria-label={`Remove tier ${index + 1}`}
              onClick={() => removeRow(row.key)}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
      {error && <Alert>{error}</Alert>}
      {saved && <Alert variant="info">Group discounts saved.</Alert>}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          size="sm"
          leadingIcon={<Plus size={16} aria-hidden="true" />}
          onClick={addRow}
        >
          Add tier
        </Button>
        <Button type="submit" size="sm" loading={pending}>
          {pending ? 'Saving…' : 'Save discounts'}
        </Button>
      </div>
    </form>
  )
}
