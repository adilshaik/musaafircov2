import { company } from '@/data/company'

export type BookingEmailData = {
  bookingId: string
  recipientName: string
  recipientEmail: string
  tripTitle: string
  departureLabel: string
  travellerNames: string[]
  travellersCount: number
  totalAmount: number
  transactionId?: string
}

export type RenderedEmail = { subject: string; html: string; text: string }

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ESCAPES[ch])
}

/** Removes CR/LF so values can never inject extra headers or break a subject. */
export function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

function formatAmount(amount: number): string {
  return inr.format(amount)
}

function bookingRef(id: string): string {
  return id.slice(0, 8).toUpperCase()
}

function bookingsUrl(): string {
  const base = (process.env.AUTH_URL ?? company.website).replace(/\/+$/, '')
  return `${base}/bookings`
}

type Row = { label: string; value: string }

function summaryRows(data: BookingEmailData): Row[] {
  const rows: Row[] = [
    { label: 'Booking reference', value: bookingRef(data.bookingId) },
    { label: 'Trip', value: stripLineBreaks(data.tripTitle) },
    { label: 'Dates', value: stripLineBreaks(data.departureLabel) },
    {
      label: `Travellers (${data.travellersCount})`,
      value: data.travellerNames.map(stripLineBreaks).join(', '),
    },
    { label: 'Total', value: formatAmount(data.totalAmount) },
  ]
  if (data.transactionId) {
    rows.push({
      label: 'Transaction ID',
      value: stripLineBreaks(data.transactionId),
    })
  }
  return rows
}

type Layout = {
  heading: string
  intro: string
  rows: Row[]
  outro: string
  cta?: { label: string; url: string }
}

function renderHtml(l: Layout): string {
  const rows = l.rows
    .map(
      (r) =>
        `<tr><td style="padding:8px 0;font-size:13px;color:#6b7280;width:38%;vertical-align:top;">${escapeHtml(r.label)}</td><td style="padding:8px 0;font-size:15px;color:#111827;vertical-align:top;">${escapeHtml(r.value)}</td></tr>`,
    )
    .join('')
  const cta = l.cta
    ? `<p style="margin:24px 0 0;"><a href="${escapeHtml(l.cta.url)}" style="display:inline-block;background:#111827;color:#ffffff;text-decoration:none;font-size:15px;padding:12px 22px;border-radius:6px;">${escapeHtml(l.cta.label)}</a></p>`
    : ''
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${escapeHtml(l.heading)}</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f4f6;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:8px;font-family:Arial,Helvetica,sans-serif;color:#111827;">
<tr><td style="padding:24px 32px;border-bottom:1px solid #e5e7eb;font-size:20px;font-weight:bold;letter-spacing:0.5px;color:#111827;">${escapeHtml(company.brand)}</td></tr>
<tr><td style="padding:28px 32px;">
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;">${escapeHtml(l.heading)}</h1>
<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#374151;">${escapeHtml(l.intro)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;">${rows}</table>
<p style="margin:20px 0 0;font-size:15px;line-height:1.6;color:#374151;">${escapeHtml(l.outro)}</p>
${cta}
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.6;color:#6b7280;">Questions? Email ${escapeHtml(company.email)} or call ${escapeHtml(company.phone)}.<br>${escapeHtml(company.brand)} &middot; ${escapeHtml(company.website)}</td></tr>
</table></td></tr></table></body></html>`
}

function renderText(l: Layout): string {
  const lines = [
    l.heading,
    '',
    l.intro,
    '',
    ...l.rows.map((r) => `${r.label}: ${r.value}`),
    '',
    l.outro,
  ]
  if (l.cta) lines.push('', `${l.cta.label}: ${l.cta.url}`)
  lines.push('', `Questions? ${company.email} | ${company.phone}`, company.brand)
  return lines.join('\n')
}

export function renderBookingReceived(data: BookingEmailData): RenderedEmail {
  const name = stripLineBreaks(data.recipientName)
  const layout: Layout = {
    heading: 'Thank you for booking',
    intro: `Hi ${name}, we have received your booking request and payment reference. Your payment is now under verification.`,
    rows: summaryRows(data),
    outro: "We'll email you again as soon as your booking is confirmed.",
  }
  return {
    subject: `Thanks for booking ${stripLineBreaks(data.tripTitle)} — we're verifying your payment`,
    html: renderHtml(layout),
    text: renderText(layout),
  }
}

export function renderBookingConfirmed(data: BookingEmailData): RenderedEmail {
  const name = stripLineBreaks(data.recipientName)
  const layout: Layout = {
    heading: 'Your booking is confirmed',
    intro: `Hi ${name}, great news: your payment is verified and your spot is confirmed.`,
    rows: summaryRows(data),
    outro:
      'Next steps: view your booking any time from your account. We will share trip details and reporting instructions closer to departure.',
    cta: { label: 'View my bookings', url: bookingsUrl() },
  }
  return {
    subject: `Confirmed: ${stripLineBreaks(data.tripTitle)} with Musaafir Co`,
    html: renderHtml(layout),
    text: renderText(layout),
  }
}
