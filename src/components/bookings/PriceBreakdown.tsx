import AnimatedPrice from '@/components/bookings/AnimatedPrice'
import { formatPaise } from '@/lib/format'
import type { PricingBreakdown } from '@/types/booking'

interface PriceBreakdownProps {
  pricing: PricingBreakdown
  travellers: number
}

export default function PriceBreakdown({ pricing, travellers }: PriceBreakdownProps) {
  const hasDiscount = pricing.discountPercent > 0 && pricing.discountAmount > 0

  return (
    <dl className="space-y-3 text-base sm:text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-stone">
          {formatPaise(pricing.unitPrice)} × {travellers} {travellers === 1 ? 'traveller' : 'travellers'}
        </dt>
        <dd className="font-semibold text-forest tabular-nums">
          <AnimatedPrice value={pricing.subtotal} />
        </dd>
      </div>
      {hasDiscount && (
        <div className="flex justify-between gap-4 rounded-xl bg-emerald-50 px-3 py-2 text-emerald-800">
          <dt>Group discount ({pricing.discountPercent}%)</dt>
          <dd className="font-semibold tabular-nums">
            <span className="sr-only">minus </span>−<AnimatedPrice value={pricing.discountAmount} />
          </dd>
        </div>
      )}
      <div className="flex justify-between gap-4">
        <dt className="text-stone">GST ({pricing.gstPercent}%)</dt>
        <dd className="font-semibold text-forest tabular-nums">
          <AnimatedPrice value={pricing.gstAmount} />
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-stone/25 pt-4">
        <dt className="font-semibold text-forest">Total</dt>
        <dd className="font-accent text-4xl text-forest tabular-nums sm:text-3xl">
          <AnimatedPrice value={pricing.total} />
        </dd>
      </div>
    </dl>
  )
}
