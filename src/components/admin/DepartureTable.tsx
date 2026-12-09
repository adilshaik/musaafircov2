import { formatPaise } from '@/lib/format'
import type { AdminDepartureSummary } from '@/types/booking'

interface DepartureTableProps {
  departures: AdminDepartureSummary[]
  caption: string
}

const HEADERS = ['Seats taken', 'Bookings', 'Awaiting review', 'Confirmed revenue']

const CELL =
  'px-4 py-3 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-1.5 max-md:before:text-xs max-md:before:text-stone max-md:before:content-[attr(data-label)]'

export default function DepartureTable({ departures, caption }: DepartureTableProps) {
  if (departures.length === 0) {
    return <p className="text-sm text-stone">No departures are scheduled for this trip.</p>
  }

  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead className="max-md:sr-only">
        <tr className="border-b border-stone/15 text-xs uppercase tracking-wider text-stone">
          <th scope="col" className="px-4 py-3 font-semibold">
            Departure
          </th>
          {HEADERS.map((header) => (
            <th key={header} scope="col" className="px-4 py-3 font-semibold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {departures.map((departure) => (
          <tr
            key={departure.departureId}
            className="border-b border-stone/10 last:border-0 max-md:block max-md:py-3"
          >
            <th scope="row" className="px-4 py-3 font-semibold text-forest max-md:block max-md:px-0 max-md:py-1.5">
              {departure.label}
            </th>
            <td data-label="Seats taken" className={CELL}>
              {departure.seatsTaken} of {departure.slotsTotal}
            </td>
            <td data-label="Bookings" className={CELL}>
              {departure.bookingsCount}
            </td>
            <td data-label="Awaiting review" className={CELL}>
              {departure.awaitingReviewCount}
            </td>
            <td data-label="Confirmed revenue" className={CELL}>
              {formatPaise(departure.confirmedRevenue)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
