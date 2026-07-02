import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalSection } from '@/components/shared/LegalPage'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `The terms that govern your use of ${company.brand} and your booking of trips, treks, and experiences with us.`,
}

const sections: LegalSection[] = [
  {
    heading: '1. Agreement to terms',
    body: (
      <p>
        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and
        use of {company.website} and any trips, treks, or experiences booked with{' '}
        {company.legalName} (&ldquo;{company.brand}&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;). By using our website or making a booking, you agree to be
        bound by these Terms. If you do not agree, please do not use our services.
      </p>
    ),
  },
  {
    heading: '2. Bookings & payments',
    body: (
      <ul>
        <li>
          A booking is confirmed only once we receive the required payment (full
          amount or the specified booking amount) and send you a written
          confirmation.
        </li>
        <li>
          All prices are listed in Indian Rupees (INR) and, unless stated
          otherwise, are per person.
        </li>
        <li>
          Payments are processed through a secure third-party payment gateway. By
          paying, you also agree to the payment provider&rsquo;s terms.
        </li>
        <li>
          We reserve the right to revise pricing due to factors beyond our control
          (such as fuel, permits, or taxes) before a booking is confirmed.
        </li>
      </ul>
    ),
  },
  {
    heading: '3. Eligibility & fitness',
    body: (
      <p>
        Many of our trips involve trekking and outdoor activity at altitude. You are
        responsible for ensuring you are medically and physically fit to
        participate, and for disclosing any pre-existing medical conditions. We may
        decline participation where we reasonably believe an activity is unsafe for a
        traveller.
      </p>
    ),
  },
  {
    heading: '4. Cancellations & refunds',
    body: (
      <p>
        Cancellations and refunds are governed by our{' '}
        <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>. Please
        read it carefully before booking, as it forms part of these Terms.
      </p>
    ),
  },
  {
    heading: '5. Changes & cancellations by us',
    body: (
      <p>
        Trips depend on weather, road conditions, permits, group size, and other
        factors. We may modify itineraries, accommodation, or transport, or in rare
        cases cancel a trip, for reasons of safety or force majeure. If we cancel a
        trip entirely, you may choose a reschedule, a credit, or a refund of amounts
        paid for that trip, as set out in our Refund &amp; Cancellation Policy.
      </p>
    ),
  },
  {
    heading: '6. Traveller responsibilities & conduct',
    body: (
      <ul>
        <li>
          Follow the instructions of trek leaders and guides at all times, and
          respect safety briefings.
        </li>
        <li>
          Carry valid identity documents and any permits communicated to you before
          the trip.
        </li>
        <li>
          Respect fellow travellers, local communities, wildlife, and the
          environment. Leave no trace.
        </li>
        <li>
          We may remove any traveller whose behaviour endangers themselves or others,
          or breaches local law, without refund.
        </li>
      </ul>
    ),
  },
  {
    heading: '7. Assumption of risk & liability',
    body: (
      <p>
        Adventure and outdoor travel carry inherent risks. To the maximum extent
        permitted by law, {company.brand} is not liable for injury, loss, delay, or
        damage arising from events beyond our reasonable control, including weather,
        natural events, acts of authorities, or the acts of third-party suppliers. We
        strongly recommend that all travellers obtain suitable travel and medical
        insurance.
      </p>
    ),
  },
  {
    heading: '8. Intellectual property',
    body: (
      <p>
        All content on {company.website}, including text, graphics, logos, and
        images, is owned by or licensed to {company.brand} and may not be reproduced
        without our written permission.
      </p>
    ),
  },
  {
    heading: '9. Governing law',
    body: (
      <p>
        These Terms are governed by the laws of India, and any disputes are subject
        to the exclusive jurisdiction of the courts at our registered place of
        business.
      </p>
    ),
  },
  {
    heading: '10. Contact us',
    body: (
      <p>
        Questions about these Terms? Email us at{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a> or visit our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
]

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      intro={`Please read these terms carefully — they govern your bookings and use of ${company.brand}.`}
      updated="2 July 2026"
      sections={sections}
    />
  )
}
