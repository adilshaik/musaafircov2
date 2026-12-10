import { Receipt, Sparkles } from 'lucide-react'
import PriceBreakdown from '@/components/bookings/PriceBreakdown'
import { cn } from '@/lib/utils'
import type { GroupDiscountTier, PricingBreakdown } from '@/types/booking'

interface PriceCardProps {
  tripTitle: string
  departureLabel: string
  travellers: number
  pricing: PricingBreakdown
  tiers: GroupDiscountTier[]
  maxTravellers: number
  /** Drops the card chrome so it can sit inside a sheet. */
  bare?: boolean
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
  bare = false,
}: PriceCardProps) {
  const upcoming = travellers > 0 ? nextTier(tiers, travellers, maxTravellers) : undefined
  const missing = upcoming ? upcoming.minTravellers - travellers : 0

  return (
    <div className={cn('space-y-4', !bare && 'rounded-3xl bg-white p-5 shadow-lift sm:p-6')}>
      <div>
        <h2 className="font-display text-xl font-bold text-forest">{tripTitle}</h2>
        <p className="text-base text-stone sm:text-sm">{departureLabel}</p>
      </div>
      <div aria-live="polite" className="space-y-3">
        {travellers > 0 ? (
          <PriceBreakdown pricing={pricing} travellers={travellers} />
        ) : (
          <p className="flex items-center gap-3 rounded-2xl bg-sand-dark px-4 py-3 text-base text-stone sm:text-sm">
            <Receipt size={20} aria-hidden="true" className="shrink-0 text-sunset-dark" />
            Add at least one traveller to see your total.
          </p>
        )}
        {upcoming && (
          <p className="flex animate-fade-in-up items-center gap-2 rounded-2xl bg-sunset/10 px-3 py-2 text-sm font-medium text-sunset-dark">
            <Sparkles size={16} aria-hidden="true" className="shrink-0" />
            Add {missing} more {missing === 1 ? 'traveller' : 'travellers'} to get {upcoming.percent}% off
          </p>
        )}
      </div>
    </div>
  )
}
