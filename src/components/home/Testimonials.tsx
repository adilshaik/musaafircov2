import { ArrowRight, Star } from 'lucide-react'
import type { Testimonial } from '@/types/testimonial'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import SectionHeading from '@/components/home/SectionHeading'
import TestimonialsSlider from '@/components/home/TestimonialsSlider'

interface TestimonialsProps {
  testimonials: Testimonial[]
  summary: { average: number | null; count: number }
}

export default function Testimonials({ testimonials, summary }: TestimonialsProps) {
  if (testimonials.length === 0) return null

  return (
    <section className="bg-sand py-section">
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <SectionHeading label="Kahaniya" title="Stories from the trail." spacing="none" />
          {summary.average !== null && summary.count > 0 && (
            <Reveal variant="scale" delay={0.2}>
              <p className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-soft">
                <Star size={22} aria-hidden="true" className="fill-sunset text-sunset" />
                <span className="font-accent text-3xl leading-none text-forest">
                  <CountUp value={summary.average} decimals={1} />
                </span>
                <span className="text-sm font-semibold text-stone">average from our travellers</span>
              </p>
            </Reveal>
          )}
        </div>

        <Reveal variant="fade">
          <TestimonialsSlider testimonials={testimonials} />
        </Reveal>

        <Reveal className="mt-8 flex justify-center md:mt-10">
          <Button href="/kahaniya" variant="outline" size="lg" trailingIcon={<ArrowRight size={18} aria-hidden="true" />}>
            Read all stories
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
