import 'server-only'
import nodemailer, { type Transporter } from 'nodemailer'
import { company } from '@/data/company'
import { stripLineBreaks } from './templates'

type MailConfig = {
  host: string
  port: number
  user: string
  pass: string
  from: string
  replyTo: string
}

export type OutgoingMail = {
  to: string
  subject: string
  html: string
  text: string
}

let transporter: Transporter | null = null
let warnedMissing = false

function readConfig(): MailConfig | null {
  const user = process.env.BREVO_SMTP_USER
  const pass = process.env.BREVO_SMTP_KEY
  const from = process.env.MAIL_FROM
  if (!user || !pass || !from) return null
  const port = Number(process.env.BREVO_SMTP_PORT ?? 587)
  return {
    host: process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com',
    port: Number.isInteger(port) && port > 0 ? port : 587,
    user,
    pass,
    from: stripLineBreaks(from),
    replyTo: stripLineBreaks(process.env.MAIL_REPLY_TO || company.email),
  }
}

function getTransporter(config: MailConfig): Transporter {
  transporter ??= nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port !== 465,
    auth: { user: config.user, pass: config.pass },
  })
  return transporter
}

/**
 * Sends one email. Resolves silently (with a one-time warning) when SMTP env
 * vars are not configured; throws on real SMTP failures.
 */
export async function sendMail(mail: OutgoingMail): Promise<void> {
  const config = readConfig()
  if (!config) {
    if (!warnedMissing) {
      warnedMissing = true
      console.warn(
        '[email] BREVO_SMTP_USER, BREVO_SMTP_KEY or MAIL_FROM is not set; emails are not being sent.',
      )
    }
    return
  }
  try {
    await getTransporter(config).sendMail({
      from: config.from,
      replyTo: config.replyTo,
      to: stripLineBreaks(mail.to),
      subject: stripLineBreaks(mail.subject),
      html: mail.html,
      text: mail.text,
    })
  } catch (error) {
    console.error(
      `[email] Failed to send "${stripLineBreaks(mail.subject)}" via ${config.host}:${config.port}:`,
      error instanceof Error ? error.message : 'unknown error',
    )
    throw error
  }
}
