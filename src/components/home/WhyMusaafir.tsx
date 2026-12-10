import { Map, Receipt, ShieldCheck, Users } from 'lucide-react'
import Container from '@/components/layout/Container'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SectionHeading from '@/components/home/SectionHeading'
import FeatureCard from '@/components/home/FeatureCard'

const reasons = [
  {
    icon: Users,
    title: 'Small batches',
    body: 'Max 12 people per group. Enough to feel like a community; small enough for every campfire conversation to matter.',
  },
  {
    icon: ShieldCheck,
    title: 'Vetted, certified guides',
    body: 'Every trek leader holds WMRT / FRT certification. Safety briefings aren’t formalities, they’re genuinely followed.',
  },
  {
    icon: Receipt,
    title: 'Transparent pricing',
    body: 'The price you see is the price you pay. No hidden add-ons, no surprise “optional” fees on day three.',
  },
  {
    icon: Map,
    title: 'Curated, not generic',
    body: 'We research and run every itinerary ourselves. If it’s on our site, someone from our team has done it recently.',
  },
]

export default function WhyMusaafir() {
  return (
    <section className="bg-sand-dark py-section">
      <Container>
        <SectionHeading
          label="Why Musaafir"
          title="Travel as it should be, with people who genuinely care."
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {reasons.map((reason) => (
            <StaggerItem className="h-full" key={reason.title}>
              <FeatureCard icon={reason.icon} title={reason.title} body={reason.body} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
