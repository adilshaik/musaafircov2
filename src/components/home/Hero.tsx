import { ChevronDown, ShieldCheck, Users } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import HeroBackdrop from '@/components/home/HeroBackdrop'
import HeroSearch from '@/components/home/HeroSearch'

const trustChips = [
  { icon: ShieldCheck, label: 'WMRT-certified guides' },
  { icon: Users, label: 'Small groups' },
]

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden">
      <HeroBackdrop />

      <Container className="relative pb-28 pt-28 text-center sm:pb-32">
        <div className="mx-auto max-w-4xl">
          <Reveal variant="fade" delay={0.1}>
            <p className="mb-5 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-sunset sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-sunset/60 sm:w-10" />
              Small batches. Big stories.
              <span aria-hidden="true" className="h-px w-8 bg-sunset/60 sm:w-10" />
            </p>
          </Reveal>

          <SplitText
            as="h1"
            text="Safar. Log. Kahaniya."
            by="word"
            immediate
            delay={0.2}
            stagger={0.14}
            className="font-display text-fluid-hero font-bold italic text-white"
          />

          <Reveal delay={0.75}>
            <p className="mx-auto mt-5 max-w-2xl text-fluid-lead text-white/85">
              Treks, weekend trips and road trips across India with 8 strangers who
              won&rsquo;t stay strangers for long.
            </p>
          </Reveal>

          <Reveal delay={0.9} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Button href="/trips" size="lg" className="w-full sm:w-auto">
              Explore upcoming trips
            </Button>
            <Button href="/about" size="lg" variant="outlineLight" className="w-full sm:w-auto">
              Our story
            </Button>
          </Reveal>

          <Reveal delay={1.05} className="mt-8 md:mt-10">
            <HeroSearch />
          </Reveal>

          <Stagger as="ul" delay={1.2} className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            {trustChips.map((chip) => (
              <StaggerItem
                as="li"
                key={chip.label}
                variant="scale"
                className="glass-dark flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sand ring-1 ring-white/10"
              >
                <chip.icon size={16} aria-hidden="true" className="text-sunset" />
                {chip.label}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>

      <a
        href="#trips"
        aria-label="Scroll to upcoming trips"
        className="absolute inset-x-0 bottom-3 mx-auto flex size-11 animate-float items-center justify-center rounded-full text-white/80 transition-colors hover:text-white focus-ring"
      >
        <ChevronDown size={28} aria-hidden="true" />
      </a>
    </section>
  )
}
