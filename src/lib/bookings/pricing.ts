import type { GroupDiscountTier, PricingBreakdown } from '@/types/booking'

export interface PricingInput {
  /** Paise per traveller. */
  unitPrice: number
  travellers: number
  tiers: GroupDiscountTier[]
  gstPercent: number
}

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100)
}

export function paiseToRupees(paise: number): number {
  return paise / 100
}

// Percentages carry at most two decimals, so scale them to integer basis
// points and round once: amount * basisPoints / 10000, half up.
function percentOf(amount: number, percent: number): number {
  return Math.round((amount * Math.round(percent * 100)) / 10_000)
}

export function pickDiscountPercent(tiers: GroupDiscountTier[], travellers: number): number {
  return tiers
    .filter((tier) => tier.minTravellers <= travellers)
    .reduce((best, tier) => Math.max(best, tier.percent), 0)
}

/**
 * Pure server-side pricing, in integer paise.
 * subtotal = unitPrice x travellers
 * discountAmount = round(subtotal x percent of the highest tier whose minTravellers <= travellers)
 * taxableAmount = subtotal - discountAmount
 * gstAmount = round(taxableAmount x gstPercent)
 * total = taxableAmount + gstAmount
 * Each percentage step is rounded to the nearest paisa (half up) exactly once.
 */
export function computePricing({
  unitPrice,
  travellers,
  tiers,
  gstPercent,
}: PricingInput): PricingBreakdown {
  const subtotal = unitPrice * travellers
  const discountPercent = pickDiscountPercent(tiers, travellers)
  const discountAmount = percentOf(subtotal, discountPercent)
  const taxableAmount = subtotal - discountAmount
  const gstAmount = percentOf(taxableAmount, gstPercent)
  return {
    unitPrice,
    subtotal,
    discountPercent,
    discountAmount,
    taxableAmount,
    gstPercent,
    gstAmount,
    total: taxableAmount + gstAmount,
  }
}
