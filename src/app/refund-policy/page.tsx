import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalSection } from '@/components/shared/LegalPage'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description: `${company.brand}'s refund and cancellation policy for trips, treks, and experiences, including timelines and eligibility.`,
}

const sections: LegalSection[] = [
  {
    heading: '1. Overview',
    body: (
      <p>
        This Refund &amp; Cancellation Policy explains how cancellations are handled
        and when refunds are issued for bookings made with {company.legalName} (&ldquo;
        {company.brand}&rdquo;). It forms part of our{' '}
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
      </p>
    ),
  },
  {
    heading: '2. Cancellation by you',
    body: (
      <ul>
        <li>
          <strong>Cancelled more than {company.cancellationCutoff}:</strong> You are
          eligible for a refund of the amount paid for the trip.
        </li>
        <li>
          <strong>Cancelled within {company.cancellationCutoff}:</strong> The booking
          is non-refundable, as costs for accommodation, transport, and permits are
          committed by then.
        </li>
        <li>
          To cancel, email us at{' '}
          <a href={`mailto:${company.email}`}>{company.email}</a> from the address
          used at booking, or contact us via our{' '}
          <Link href="/contact">contact page</Link>. The cancellation is effective
          from the time we receive your request.
        </li>
      </ul>
    ),
  },
  {
    heading: '3. Refund timeline',
    body: (
      <p>
        Once a cancellation is approved as eligible, the refund is processed to your
        original payment method within <strong>{company.refundWindow}</strong>.
        Depending on your bank or payment provider, it may take a few additional days
        for the amount to reflect in your account. Any payment gateway charges, where
        applicable, may be deducted from the refund.
      </p>
    ),
  },
  {
    heading: '4. Cancellation by us',
    body: (
      <p>
        On rare occasions we may need to cancel a trip due to unsafe weather,
        insufficient group size, permit issues, or other circumstances beyond our
        control. In such cases you may choose to reschedule to another available
        batch, receive a travel credit, or take a full refund of the amount paid for
        that trip, processed within {company.refundWindow}.
      </p>
    ),
  },
  {
    heading: '5. Non-refundable situations',
    body: (
      <ul>
        <li>
          No-shows, or arriving too late to join the trip as scheduled.
        </li>
        <li>
          Leaving a trip early, or unused portions of an itinerary, for personal
          reasons.
        </li>
        <li>
          Removal from a trip due to conduct that endangers others or breaches our{' '}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
        </li>
        <li>
          Third-party costs (such as personal purchases, insurance, or add-ons) that
          are non-refundable by their provider.
        </li>
      </ul>
    ),
  },
  {
    heading: '6. Rescheduling',
    body: (
      <p>
        Where a batch has availability, we will try to accommodate a reasonable
        request to move to a different date. Rescheduling is subject to availability
        and any difference in trip price, and is offered at our discretion.
      </p>
    ),
  },
  {
    heading: '7. Contact us',
    body: (
      <p>
        For any cancellation or refund query, reach us at{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a>. We&rsquo;re happy to
        help.
      </p>
    ),
  },
]

export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund & Cancellation Policy"
      intro={`Cancel more than ${company.cancellationCutoff} and you're eligible for a refund, processed within ${company.refundWindow}.`}
      updated="2 July 2026"
      sections={sections}
    />
  )
}
