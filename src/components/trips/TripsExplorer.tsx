'use client'

import { useMemo, useState } from 'react'
import type { Trip } from '@/types/trip'
import TripFilters, { defaultFilters, type Filters } from '@/components/trips/TripFilters'
import TripGrid from '@/components/trips/TripGrid'

interface TripsExplorerProps {
  trips: Trip[]
}

export default function TripsExplorer({ trips }: TripsExplorerProps) {
  const [filters, setFilters] = useState<Filters>(defaultFilters)

  const regions = useMemo(() => [...new Set(trips.map((t) => t.region))].sort(), [trips])

  const filtered = useMemo(() => {
    const query = filters.search.toLowerCase()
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
      if (filters.maxPrice < defaultFilters.maxPrice && t.basePrice > filters.maxPrice) return false
      return true
    })
  }, [filters, trips])

  return (
    <div className="flex items-start gap-10">
      <aside className="sticky top-24 hidden w-60 shrink-0 md:block">
        <TripFilters filters={filters} onChange={setFilters} regions={regions} />
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 md:hidden">
          <TripFilters filters={filters} onChange={setFilters} regions={regions} />
        </div>

        <p className="mb-6 text-sm text-stone">
          {filtered.length} trip{filtered.length !== 1 ? 's' : ''} found
        </p>
        <TripGrid trips={filtered} />
      </div>
    </div>
  )
}
