import type { ReactNode } from 'react'
import Container from '@/components/layout/Container'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'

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
      <div className="relative overflow-hidden bg-forest pt-32 pb-12 md:pt-40 md:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 animate-float rounded-full bg-sunset/15 blur-3xl md:size-[26rem]" />
        <Container narrow className="relative">
          <Reveal variant="fade">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sunset">
              {eyebrow}
            </p>
          </Reveal>
          <SplitText
            as="h1"
            text={title}
            immediate
            className="mb-5 font-display text-fluid-h1 font-bold text-sand"
          />
          <Reveal delay={0.2}>
            <p className="text-fluid-lead text-sand/75">{intro}</p>
            <p className="mt-6 text-xs uppercase tracking-widest text-sand/60">
              Last updated: {updated}
            </p>
          </Reveal>
        </Container>
      </div>

      <div className="bg-sand py-12 md:py-20">
        <Container narrow>
          <div className="space-y-10 md:space-y-14">
            {sections.map((section, i) => (
              <Reveal key={section.heading} delay={Math.min(i, 3) * 0.05}>
                <section>
                  <h2 className="mb-4 flex items-baseline gap-3 font-display text-fluid-h3 font-bold text-forest">
                    <span aria-hidden="true" className="font-accent text-lg tracking-wider text-sunset-dark">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-base leading-7 text-forest/80 sm:text-[1.0625rem] sm:leading-8 [&_a]:font-semibold [&_a]:text-sunset-dark [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-forest [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </>
  )
}
