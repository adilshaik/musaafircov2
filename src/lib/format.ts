import { paiseToRupees } from '@/lib/bookings/pricing'

const TIME_ZONE = 'Asia/Kolkata'

const rupeeWhole = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const rupeeWithPaise = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const dateTime = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: TIME_ZONE,
})

/** Formats integer paise as rupees; shows paise only when there are any. */
export function formatPaise(paise: number): string {
  const formatter = paise % 100 === 0 ? rupeeWhole : rupeeWithPaise
  return formatter.format(paiseToRupees(paise))
}

export function formatDateTime(iso: string): string {
  return dateTime.format(new Date(iso))
}
