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
    <table role="table" className="w-full text-left text-sm max-md:block">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row" className="border-b border-stone/15 text-xs uppercase tracking-wider text-stone">
          <th role="columnheader" scope="col" className="px-4 py-3 font-semibold">
            Departure
          </th>
          {HEADERS.map((header) => (
            <th key={header} role="columnheader" scope="col" className="px-4 py-3 font-semibold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block max-md:space-y-3">
        {departures.map((departure) => (
          <tr role="row"
            key={departure.departureId}
            className="border-b border-stone/10 last:border-0 max-md:block max-md:rounded-2xl max-md:border-0 max-md:bg-sand max-md:p-4"
          >
            <th role="rowheader" scope="row" className="px-4 py-3 font-semibold text-forest max-md:block max-md:px-0 max-md:py-1.5">
              {departure.label}
            </th>
            <td role="cell" data-label="Seats taken" className={CELL}>
              {departure.seatsTaken} of {departure.slotsTotal}
            </td>
            <td role="cell" data-label="Bookings" className={CELL}>
              {departure.bookingsCount}
            </td>
            <td role="cell" data-label="Awaiting review" className={CELL}>
              {departure.awaitingReviewCount}
            </td>
            <td role="cell" data-label="Confirmed revenue" className={CELL}>
              {formatPaise(departure.confirmedRevenue)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
