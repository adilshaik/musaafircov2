import type { Metadata } from 'next'
import Image from 'next/image'
import { Heart, Mountain, ShieldCheck, Users } from 'lucide-react'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import { getSiteStats } from '@/lib/stats'
import StatBand from '@/components/shared/StatBand'
import CTABand from '@/components/shared/CTABand'
import Parallax from '@/components/motion/Parallax'
import Reveal from '@/components/motion/Reveal'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SectionHeading from '@/components/home/SectionHeading'
import FeatureCard from '@/components/home/FeatureCard'
import FounderSection from '@/components/about/FounderSection'
import { getFounderProfile } from '@/lib/founder'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'MusaafirCo is a travel and trekking platform helping people discover India through curated group trips. Learn about our mission, values, and founder.',
}

const values = [
  {
    icon: Heart,
    title: 'Affordability',
    body: 'Incredible travel shouldn\'t require a salary sacrifice. We keep costs honest by running lean, efficient operations with no commissions to aggregators.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety',
    body: 'Certified guides, detailed protocols, emergency planning, and medical equipment on every trip. Non-negotiable.',
  },
  {
    icon: Users,
    title: 'Community',
    body: 'The best part of any trip is the people. We keep groups small and curate batches so strangers become friends.',
  },
  {
    icon: Mountain,
    title: 'Memorable travel',
    body: 'Not just another trip. We design for the moments you\'ll be telling stories about ten years from now.',
  },
]

async function loadFounder() {
  try {
    return await getFounderProfile()
  } catch {
    return null
  }
}

async function loadStats() {
  try {
    return await getSiteStats()
  } catch {
    return []
  }
}

export default async function AboutPage() {
  const [stats, founder] = await Promise.all([loadStats(), loadFounder()])

  return (
    <>
      <PageHeader
        label="Our story"
        title="Built by travellers, for travellers."
        description="MusaafirCo started as a WhatsApp group of friends planning a Kedarkantha trek. Today we’re a community of travellers who refuse to experience India from a tour bus."
      />

      <StatBand stats={stats} />

      <section className="bg-sand py-section">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                label="Mission"
                title="Make the mountains accessible to everyone."
                spacing="tight"
              />
              <Stagger className="space-y-4 text-base leading-relaxed text-stone sm:text-lg">
                <StaggerItem>
                  <p>
                    Most Indians never trek. Not because they don&rsquo;t want to, but because it
                    feels complicated, expensive, or unsafe. Which guide do you trust? How do you
                    handle altitude sickness? What if you&rsquo;re alone?
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <p>
                    MusaafirCo answers all of those questions. We handle the logistics, the safety,
                    the companions. You just show up.
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <p>
                    We believe the best travel experiences are built around three things: genuine
                    curiosity about a place, people worth experiencing it with, and the confidence
                    that comes from proper preparation.
                  </p>
                </StaggerItem>
              </Stagger>
            </div>

            <div className="relative">
              <Reveal variant="mask" duration={1.1}>
                <Parallax className="aspect-4/5 rounded-3xl" speed={0.08}>
                  <Image
                    src="https://picsum.photos/seed/about-mission/800/1000"
                    alt="MusaafirCo trek group at a Himalayan campsite"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </Parallax>
              </Reveal>
              <Reveal
                variant="scale"
                delay={0.6}
                className="glass-dark absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 ring-1 ring-white/15 sm:left-6"
              >
                <Mountain size={22} aria-hidden="true" className="text-sunset" />
                <p className="text-sm font-semibold text-sand">Small groups, certified guides</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-sand-dark py-section">
        <Container>
          <SectionHeading label="What we stand for" title="Four values, no exceptions." />
          <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {values.map((value) => (
              <StaggerItem key={value.title} className="h-full">
                <FeatureCard icon={value.icon} title={value.title} body={value.body} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {founder && <FounderSection profile={founder} />}

      <CTABand
        heading="Ready to travel with us?"
        body="Browse upcoming trips and find your next adventure. We'd love to have you on the trail."
        primaryLabel="Explore trips"
        primaryHref="/trips"
        secondaryLabel="Get in touch"
        secondaryHref="/contact"
        dark
      />
    </>
  )
}
