'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import type { Trip } from '@/types/trip'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import FilterChipGroup from '@/components/trips/FilterChipGroup'
import TripFilters, {
  PRICE_MAX,
  activeFilterCount,
  defaultFilters,
  typeOptions,
  type Filters,
} from '@/components/trips/TripFilters'
import TripGrid from '@/components/trips/TripGrid'
import type { tripAvailability } from '@/lib/bookings/departures'

interface TripsExplorerProps {
  trips: Trip[]
  /** Seeds the search box, e.g. from the home hero. */
  initialSearch: string
  /** Computed on the server, keyed by slug. */
  availability: Record<string, ReturnType<typeof tripAvailability>>
}

export default function TripsExplorer({ trips, availability, initialSearch }: TripsExplorerProps) {
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, search: initialSearch })
  const [sheetOpen, setSheetOpen] = useState(false)

  const regions = useMemo(() => [...new Set(trips.map((t) => t.region))].sort(), [trips])

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase()
    return trips.filter((t) => {
      if (
        query &&
        !t.title.toLowerCase().includes(query) &&
        !t.region.toLowerCase().includes(query) &&
        !t.location.toLowerCase().includes(query)
      ) {
        return false
      }
      if (filters.type && t.type !== filters.type) return false
      if (filters.difficulty && t.difficulty !== filters.difficulty) return false
      if (filters.region && t.region !== filters.region) return false
      // The slider's top end means "any price", so trips above it stay listed.
      if (filters.maxPrice < PRICE_MAX && t.basePrice > filters.maxPrice) return false
      return true
    })
  }, [filters, trips])

  const activeCount = activeFilterCount(filters)
  const reset = () => setFilters(defaultFilters)

  return (
    <div>
      <div className="flex items-start gap-8 xl:gap-12">
        <aside
          aria-label="Trip filters"
          className="sticky top-24 hidden w-72 shrink-0 rounded-3xl bg-white p-6 shadow-soft lg:block"
        >
          <TripFilters idPrefix="sidebar" filters={filters} onChange={setFilters} regions={regions} />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="sticky top-[var(--header-offset,calc(4rem+env(safe-area-inset-top)))] transition-[top] duration-300 ease-out-expo z-20 -mx-(--gutter) space-y-3 border-b border-stone/10 px-(--gutter) py-3 glass lg:mx-0 lg:rounded-3xl lg:border lg:px-4">
            <div className="relative">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-stone"
              />
              <Input
                type="search"
                aria-label="Search trips by name or place"
                placeholder="Search treks, places, regions"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="pl-11 pr-12"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => setFilters({ ...filters, search: '' })}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone transition-colors hover:text-forest focus-ring"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="lg:hidden">
              <FilterChipGroup
                scroll
                label="Trip type"
                options={typeOptions}
                value={filters.type}
                onChange={(type) => setFilters({ ...filters, type })}
              />
            </div>
          </div>

          <p aria-live="polite" className="mt-6 mb-5 text-base text-stone">
            <span className="font-bold text-forest">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'trip' : 'trips'} found
          </p>
          <TripGrid trips={filtered} availability={availability} onReset={reset} />
        </div>
      </div>

      <div className="pointer-events-none sticky bottom-4 z-30 mt-8 flex justify-center pb-safe lg:hidden">
        <div className="pointer-events-auto">
          <Button
            size="lg"
            onClick={() => setSheetOpen(true)}
            leadingIcon={<SlidersHorizontal size={18} aria-hidden="true" />}
          >
            Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </Button>
        </div>
      </div>

      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} title="Filter trips">
        <TripFilters idPrefix="sheet" filters={filters} onChange={setFilters} regions={regions} />
        <div className="mt-6">
          <Button fullWidth onClick={() => setSheetOpen(false)}>
            Show {filtered.length} {filtered.length === 1 ? 'trip' : 'trips'}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
