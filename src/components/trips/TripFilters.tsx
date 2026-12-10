'use client'

import { X } from 'lucide-react'
import type { Difficulty, TripType } from '@/types/trip'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import { labelClasses } from '@/components/ui/fieldStyles'
import FilterChipGroup from '@/components/trips/FilterChipGroup'
import { difficultyLabel, typeLabel } from '@/components/trips/tripLabels'
import { formatPrice } from '@/lib/utils'

export interface Filters {
  search: string
  type: TripType | ''
  difficulty: Difficulty | ''
  region: string
  maxPrice: number
}

export const PRICE_MIN = 2000
export const PRICE_MAX = 50000
const PRICE_STEP = 500

export const defaultFilters: Filters = {
  search: '',
  type: '',
  difficulty: '',
  region: '',
  maxPrice: PRICE_MAX,
}

export const typeOptions = (Object.keys(typeLabel) as TripType[]).map((value) => ({
  value,
  label: typeLabel[value],
}))

const difficultyOptions = (Object.keys(difficultyLabel) as Difficulty[]).map((value) => ({
  value,
  label: difficultyLabel[value],
}))

/** Filters other than the search text, which has its own box. */
export function activeFilterCount(filters: Filters): number {
  return [
    filters.type !== '',
    filters.difficulty !== '',
    filters.region !== '',
    filters.maxPrice < PRICE_MAX,
  ].filter(Boolean).length
}

interface TripFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  /** Regions of the trips on offer. */
  regions: string[]
  /** Keeps field ids unique when the panel renders in both the sidebar and the sheet. */
  idPrefix: string
}

export default function TripFilters({ filters, onChange, regions, idPrefix }: TripFiltersProps) {
  const activeCount = activeFilterCount(filters)

  return (
    <div className="space-y-6">
      <div className="flex min-h-11 items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-forest">Refine</h2>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            leadingIcon={<X size={14} aria-hidden="true" />}
            onClick={() => onChange({ ...defaultFilters, search: filters.search })}
          >
            Clear ({activeCount})
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <p className={labelClasses}>Trip type</p>
        <FilterChipGroup
          label="Trip type"
          options={typeOptions}
          value={filters.type}
          onChange={(type) => onChange({ ...filters, type })}
        />
      </div>

      <div className="space-y-2">
        <p className={labelClasses}>Difficulty</p>
        <FilterChipGroup
          label="Difficulty"
          options={difficultyOptions}
          value={filters.difficulty}
          onChange={(difficulty) => onChange({ ...filters, difficulty })}
        />
      </div>

      <Select
        id={`${idPrefix}-region`}
        label="Region"
        value={filters.region}
        onChange={(e) => onChange({ ...filters, region: e.target.value })}
      >
        <option value="">All regions</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </Select>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label htmlFor={`${idPrefix}-max-price`} className={labelClasses}>
            Max price
          </label>
          <span className="text-sm font-bold text-sunset-dark">
            {filters.maxPrice < PRICE_MAX ? formatPrice(filters.maxPrice) : 'Any'}
          </span>
        </div>
        <input
          id={`${idPrefix}-max-price`}
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="h-11 w-full cursor-pointer accent-sunset"
        />
        <div className="flex justify-between text-xs text-stone">
          <span>{formatPrice(PRICE_MIN)}</span>
          <span>{formatPrice(PRICE_MAX)}</span>
        </div>
      </div>
    </div>
  )
}
