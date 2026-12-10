import { useMemo } from 'react'
import TripDetail from '@/components/trips/TripDetail'
import { draftToPreviewTrip, type TripDraft } from '@/components/admin/trip-editor/tripDraft'

interface TripPreviewProps {
  draft: TripDraft
}

export default function TripPreview({ draft }: TripPreviewProps) {
  const trip = useMemo(() => draftToPreviewTrip(draft), [draft])

  return (
    <div role="region" aria-label="Live preview" className="overflow-hidden rounded-3xl border border-stone/15 bg-sand">
      <p className="bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sand/70">
        Live preview of the public page
      </p>
      <TripDetail trip={trip} showBooking={false} headingLevel="h2" />
    </div>
  )
}
