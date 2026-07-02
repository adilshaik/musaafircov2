import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalSection } from '@/components/shared/LegalPage'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${company.brand} collects, uses, and protects your personal information when you book trips and use our website.`,
}

const sections: LegalSection[] = [
  {
    heading: '1. Introduction',
    body: (
      <p>
        {company.legalName} (&ldquo;{company.brand}&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo; or &ldquo;our&rdquo;) is committed to protecting your
        privacy. This Privacy Policy explains what information we collect, how we
        use it, and the choices you have when you visit {company.website} or book
        a trip with us. By using our website or services, you agree to the
        practices described here.
      </p>
    ),
  },
  {
    heading: '2. Information we collect',
    body: (
      <>
        <p>We collect information you provide directly to us, including:</p>
        <ul>
          <li>
            <strong>Contact details</strong> — name, email address, phone number,
            and city, when you fill in a form, register for a trip, or contact us.
          </li>
          <li>
            <strong>Booking details</strong> — trip preferences, group size,
            emergency contact, and any health or dietary information you choose to
            share for safety.
          </li>
          <li>
            <strong>Payment information</strong> — payments are processed by our
            third-party payment gateway. We do not store your full card or bank
            details on our servers; we only retain a transaction reference and
            payment status.
          </li>
          <li>
            <strong>Usage data</strong> — basic analytics such as pages visited,
            device and browser type, and approximate location, collected
            automatically via cookies and similar technologies.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '3. How we use your information',
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Process bookings, payments, and send booking confirmations.</li>
          <li>
            Communicate with you about your trip, itinerary changes, and safety
            updates.
          </li>
          <li>Respond to enquiries and provide customer support.</li>
          <li>
            Send you updates about upcoming trips and offers, where you have opted
            in (you can unsubscribe at any time).
          </li>
          <li>Improve our website, services, and safety protocols.</li>
          <li>Comply with legal and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    heading: '4. Payment processing',
    body: (
      <p>
        Online payments are handled by a PCI-DSS compliant third-party payment
        gateway. When you make a payment, your card, UPI, or banking information is
        collected and processed directly by the payment provider under their own
        terms and privacy policy. We recommend you review the payment
        provider&rsquo;s privacy policy before completing a transaction.
      </p>
    ),
  },
  {
    heading: '5. Sharing your information',
    body: (
      <>
        <p>
          We do not sell your personal information. We only share it with:
        </p>
        <ul>
          <li>
            Trusted service providers (payment gateways, hosting, analytics, and
            communication tools) who process data on our behalf.
          </li>
          <li>
            Trek leaders, guides, and accommodation or transport partners, strictly
            as needed to deliver your trip.
          </li>
          <li>
            Authorities or third parties where required by law, or to protect the
            safety and rights of travellers and staff.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '6. Cookies',
    body: (
      <p>
        We use cookies and similar technologies to keep the site working, remember
        your preferences, and understand how the site is used. You can control or
        disable cookies through your browser settings, although some features may
        not work as intended if you do.
      </p>
    ),
  },
  {
    heading: '7. Data retention & security',
    body: (
      <p>
        We retain your personal information only for as long as necessary to
        provide our services and to meet legal, accounting, or reporting
        requirements. We use reasonable technical and organisational measures to
        protect your data, though no method of transmission over the internet is
        completely secure.
      </p>
    ),
  },
  {
    heading: '8. Your rights',
    body: (
      <p>
        You may request access to, correction of, or deletion of your personal
        information, and you may withdraw consent to marketing communications at any
        time. To exercise any of these rights, contact us at{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    ),
  },
  {
    heading: '9. Changes to this policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. The latest version will
        always be posted on this page with a revised &ldquo;Last updated&rdquo; date.
      </p>
    ),
  },
  {
    heading: '10. Contact us',
    body: (
      <p>
        For any questions about this Privacy Policy or your data, reach us at{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a> or through our{' '}
        <Link href="/contact">contact page</Link>. Registered address:{' '}
        {company.address}.
      </p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`Your privacy matters to us. This policy explains what we collect and how we use it when you travel with ${company.brand}.`}
      updated="2 July 2026"
      sections={sections}
    />
  )
}
