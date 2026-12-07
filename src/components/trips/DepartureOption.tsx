import { cn, formatDate, formatPrice } from '@/lib/utils'
import type { TripDate } from '@/types/trip'

interface DepartureOptionProps {
  departure: TripDate
  price: number
  checked: boolean
  onSelect: (id: string) => void
}

export default function DepartureOption({
  departure,
  price,
  checked,
  onSelect,
}: DepartureOptionProps) {
  const soldOut = departure.slotsLeft <= 0

  return (
    <label
      className={cn(
        'flex items-center justify-between gap-4 rounded-2xl border-2 p-4 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-sunset',
        checked ? 'border-sunset bg-sunset/5' : 'border-stone/20 bg-white',
        soldOut ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-sunset/60'
      )}
    >
      <input
        type="radio"
        name="departureId"
        value={departure.id}
        checked={checked}
        disabled={soldOut}
        onChange={() => onSelect(departure.id)}
        className="sr-only"
      />
      <span>
        <span className="block text-sm font-semibold text-forest">
          {formatDate(departure.startDate)} &ndash; {formatDate(departure.endDate)}
        </span>
        <span
          className={cn(
            'block text-xs',
            soldOut || departure.slotsLeft <= 3 ? 'text-sunset-dark' : 'text-stone'
          )}
        >
          {soldOut ? 'Sold out' : `${departure.slotsLeft} of ${departure.slotsTotal} slots left`}
        </span>
      </span>
      <span className="text-sm font-semibold text-forest">{formatPrice(price)}</span>
    </label>
  )
}
