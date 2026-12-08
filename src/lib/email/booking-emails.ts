import 'server-only'
import { sendMail } from './transport'
import {
  renderBookingConfirmed,
  renderBookingReceived,
  type BookingEmailData,
} from './templates'

export type { BookingEmailData }

export async function sendBookingReceivedEmail(
  data: BookingEmailData,
): Promise<void> {
  await sendMail({ to: data.recipientEmail, ...renderBookingReceived(data) })
}

export async function sendBookingConfirmedEmail(
  data: BookingEmailData,
): Promise<void> {
  await sendMail({ to: data.recipientEmail, ...renderBookingConfirmed(data) })
}
