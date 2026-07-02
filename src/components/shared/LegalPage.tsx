import type { ReactNode } from 'react'
import Container from '@/components/layout/Container'
import RevealOnScroll from '@/components/shared/RevealOnScroll'

export interface LegalSection {
  heading: string
  body: ReactNode
}

interface LegalPageProps {
  eyebrow: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}

export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <>
      {/* Header */}
      <div className="bg-forest pt-28 pb-16">
        <Container narrow>
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset mb-4">
              {eyebrow}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-sand leading-tight mb-5">
              {title}
            </h1>
            <p className="text-sand/70 leading-relaxed text-lg">{intro}</p>
            <p className="mt-6 text-xs uppercase tracking-widest text-sand/40">
              Last updated: {updated}
            </p>
          </RevealOnScroll>
        </Container>
      </div>

      {/* Body */}
      <div className="bg-sand py-16 md:py-24">
        <Container narrow>
          <div className="space-y-10">
            {sections.map((section, i) => (
              <RevealOnScroll key={section.heading} delay={Math.min(i, 3) * 0.05}>
                <section>
                  <h2 className="font-display text-2xl font-bold text-forest mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-stone leading-relaxed [&_a]:text-sunset [&_a]:font-semibold [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-forest">
                    {section.body}
                  </div>
                </section>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </div>
    </>
  )
}
