import PriceBreakdown from '@/components/bookings/PriceBreakdown'
import type { GroupDiscountTier, PricingBreakdown } from '@/types/booking'

interface PriceCardProps {
  tripTitle: string
  departureLabel: string
  travellers: number
  pricing: PricingBreakdown
  tiers: GroupDiscountTier[]
  maxTravellers: number
}

/** The closest unreached tier that the departure still has room for. */
function nextTier(
  tiers: GroupDiscountTier[],
  travellers: number,
  maxTravellers: number,
): GroupDiscountTier | undefined {
  return tiers
    .filter((tier) => tier.minTravellers > travellers && tier.minTravellers <= maxTravellers)
    .sort((a, b) => a.minTravellers - b.minTravellers)[0]
}

export default function PriceCard({
  tripTitle,
  departureLabel,
  travellers,
  pricing,
  tiers,
  maxTravellers,
}: PriceCardProps) {
  const upcoming = travellers > 0 ? nextTier(tiers, travellers, maxTravellers) : undefined
  const missing = upcoming ? upcoming.minTravellers - travellers : 0

  return (
    <div className="space-y-4 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.12)]">
      <div>
        <h2 className="font-display text-xl font-bold text-forest">{tripTitle}</h2>
        <p className="text-sm text-stone">{departureLabel}</p>
      </div>
      <div aria-live="polite">
        {travellers > 0 ? (
          <PriceBreakdown pricing={pricing} travellers={travellers} />
        ) : (
          <p className="rounded-2xl bg-sand-dark px-4 py-3 text-sm text-stone">
            Add at least one traveller to see your total.
          </p>
        )}
        {upcoming && (
          <p className="mt-3 text-xs text-sunset-dark">
            Add {missing} more {missing === 1 ? 'traveller' : 'travellers'} to get {upcoming.percent}% off
          </p>
        )}
      </div>
    </div>
  )
}
