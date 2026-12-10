import type { Metadata } from 'next'
import { Clock } from 'lucide-react'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import Reveal from '@/components/motion/Reveal'
import ContactChannels from '@/components/contact/ContactChannels'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Questions about a trip, a custom group plan, or just want to say hello? Call, WhatsApp, email or send us a message.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get in touch"
        title="Let’s plan something together."
        description="Have a question about a trip, want to plan a custom group experience, or just want to say hello? We’re here."
      />

      <div className="bg-sand py-section">
        <Container className="space-y-10 md:space-y-14">
          <ContactChannels />

          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            <Reveal className="lg:col-span-3">
              <ContactForm />
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-2">
              <aside className="relative isolate overflow-hidden rounded-3xl bg-forest p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 -z-10 size-48 animate-float rounded-full bg-sunset/25 blur-3xl"
                />
                <Clock size={28} aria-hidden="true" className="mb-4 text-sunset" />
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-sunset">
                  Response time
                </p>
                <h2 className="mb-3 font-display text-fluid-h3 font-bold text-sand">
                  We reply within 24 hours.
                </h2>
                <p className="text-base leading-relaxed text-sand/75">
                  For urgent trip queries, WhatsApp is the fastest way to reach us. For booking and
                  payment questions, email works best.
                </p>
              </aside>
            </Reveal>
          </div>
        </Container>
      </div>
    </>
  )
}
