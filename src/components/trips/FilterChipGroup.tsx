'use client'

import FilterChip from '@/components/trips/FilterChip'
import { cn } from '@/lib/utils'

interface FilterChipOption<T extends string> {
  value: T
  label: string
}

interface FilterChipGroupProps<T extends string> {
  label: string
  options: readonly FilterChipOption<T>[]
  value: T | ''
  onChange: (value: T | '') => void
  /** One swipeable row that bleeds to the screen edges, for use in the sticky bar. */
  scroll?: boolean
}

// Single-select chips with a leading "All"; tapping the active chip clears it
export default function FilterChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  scroll = false,
}: FilterChipGroupProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'flex gap-2',
        scroll
          ? '-mx-(--gutter) overflow-x-auto overscroll-x-contain px-(--gutter) py-1 scrollbar-none'
          : 'flex-wrap'
      )}
    >
      <FilterChip label="All" selected={value === ''} onClick={() => onChange('')} />
      {options.map((option) => (
        <FilterChip
          key={option.value}
          label={option.label}
          selected={value === option.value}
          onClick={() => onChange(value === option.value ? '' : option.value)}
        />
      ))}
    </div>
  )
}
