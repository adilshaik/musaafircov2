import type { Testimonial } from '@/types/testimonial'
import Container from '@/components/layout/Container'
import SectionLabel from '@/components/shared/SectionLabel'
import RevealOnScroll from '@/components/shared/RevealOnScroll'
import TestimonialsSlider from '@/components/home/TestimonialsSlider'

interface TestimonialsProps {
  testimonials: Testimonial[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="bg-sand py-16 md:py-24">
      <Container>
        <div className="mb-12">
          <SectionLabel>Kahaniya</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-forest leading-tight">
            Stories from the trail.
          </h2>
        </div>

        <RevealOnScroll>
          <TestimonialsSlider testimonials={testimonials} />
        </RevealOnScroll>
      </Container>
    </section>
  )
}
