import { ChevronUp } from 'lucide-react'
import AnimatedPrice from '@/components/bookings/AnimatedPrice'
import Button from '@/components/ui/Button'

interface BookingSummaryBarProps {
  /** Paise; only shown once there is at least one traveller. */
  total: number
  travellers: number
  disabled: boolean
  pending: boolean
  onShowDetails: () => void
}

// Mobile-only bar that sticks to the bottom of the form: live total, price details sheet trigger and the primary action
export default function BookingSummaryBar({
  total,
  travellers,
  disabled,
  pending,
  onShowDetails,
}: BookingSummaryBarProps) {
  return (
    <div className="glass sticky bottom-0 z-30 -mx-(--gutter) border-t border-stone/15 px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(26,36,33,0.1)] lg:hidden">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onShowDetails}
          aria-label="Show price details"
          className="flex min-h-12 min-w-0 flex-1 cursor-pointer flex-col items-start justify-center rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
        >
          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-stone">
            {travellers === 0 ? 'Total' : `Total · ${travellers} ${travellers === 1 ? 'traveller' : 'travellers'}`}
            <ChevronUp size={14} aria-hidden="true" />
          </span>
          {travellers > 0 ? (
            <AnimatedPrice value={total} className="font-accent text-3xl leading-none text-forest" />
          ) : (
            <span className="text-base font-semibold text-forest">Add a traveller</span>
          )}
        </button>
        <Button type="submit" size="md" disabled={disabled} loading={pending}>
          {pending ? 'Booking…' : 'Continue'}
        </Button>
      </div>
    </div>
  )
}
