import { Award, HeartPulse, Radio, Users2 } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SectionHeading from '@/components/home/SectionHeading'
import FeatureCard from '@/components/home/FeatureCard'

const pillars = [
  {
    icon: Award,
    title: 'Certified trek leaders',
    body: 'Every guide holds WMRT Level 2+ or FRT certification, no exceptions. We verify credentials before every batch.',
  },
  {
    icon: HeartPulse,
    title: 'Medical prep & monitoring',
    body: 'Oxygen cylinder, pulse oximeter, and AMS medication on every high-altitude trek. Daily health checks for all trekkers.',
  },
  {
    icon: Radio,
    title: 'Emergency protocols',
    body: 'Each guide carries a satellite communicator. Evacuation plans are coordinated with the nearest hospital before departure.',
  },
  {
    icon: Users2,
    title: '1:6 guide ratio',
    body: 'Maximum one guide for every six trekkers on technical routes. No one gets left behind.',
  },
]

export default function SafetyGuides() {
  return (
    <section className="bg-sand-dark py-section">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-2">
            <SectionHeading label="Safety first" title="Adventure without compromise." spacing="tight" />
            <Reveal delay={0.1}>
              <div className="space-y-4 text-base leading-relaxed text-stone sm:text-lg">
                <p>
                  Every year, incidents on Indian treks happen because operators cut corners on
                  guides, gear, or emergency planning.
                </p>
                <p>
                  We don&rsquo;t. Our safety standards are non-negotiable, and we&rsquo;d rather
                  cancel a trip than send an unprepared group into the mountains.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button href="/contact" variant="outline" size="lg" className="w-full sm:w-auto">
                Ask us about safety
              </Button>
            </Reveal>
          </div>

          <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-3">
            {pillars.map((pillar) => (
              <StaggerItem className="h-full" key={pillar.title}>
                <FeatureCard icon={pillar.icon} title={pillar.title} body={pillar.body} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  )
}
