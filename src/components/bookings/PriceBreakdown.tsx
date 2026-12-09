import { formatPaise } from '@/lib/format'
import type { PricingBreakdown } from '@/types/booking'

interface PriceBreakdownProps {
  pricing: PricingBreakdown
  travellers: number
}

export default function PriceBreakdown({ pricing, travellers }: PriceBreakdownProps) {
  const hasDiscount = pricing.discountPercent > 0 && pricing.discountAmount > 0

  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-stone">
          {formatPaise(pricing.unitPrice)} × {travellers} {travellers === 1 ? 'traveller' : 'travellers'}
        </dt>
        <dd className="font-semibold text-forest">{formatPaise(pricing.subtotal)}</dd>
      </div>
      {hasDiscount && (
        <div className="flex justify-between gap-4">
          <dt className="text-stone">Group discount ({pricing.discountPercent}%)</dt>
          <dd className="font-semibold text-forest">
            <span className="sr-only">minus </span>−{formatPaise(pricing.discountAmount)}
          </dd>
        </div>
      )}
      <div className="flex justify-between gap-4">
        <dt className="text-stone">GST ({pricing.gstPercent}%)</dt>
        <dd className="font-semibold text-forest">{formatPaise(pricing.gstAmount)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-stone/10 pt-3">
        <dt className="font-semibold text-forest">Total</dt>
        <dd className="font-accent text-3xl text-forest">{formatPaise(pricing.total)}</dd>
      </div>
    </dl>
  )
}
