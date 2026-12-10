import Image from 'next/image'
import { Users } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Parallax from '@/components/motion/Parallax'
import Reveal from '@/components/motion/Reveal'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SectionHeading from '@/components/home/SectionHeading'
import { cn } from '@/lib/utils'

const images = [
  'https://picsum.photos/seed/comm1/400/533',
  'https://picsum.photos/seed/comm2/400/533',
  'https://picsum.photos/seed/comm3/400/533',
  'https://picsum.photos/seed/comm4/400/533',
  'https://picsum.photos/seed/comm5/400/533',
  'https://picsum.photos/seed/comm6/400/533',
]

export default function CommunityBand() {
  return (
    <section className="relative isolate overflow-hidden bg-forest py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 size-72 animate-float rounded-full bg-sunset/20 blur-3xl md:size-[26rem]" />
        <div className="absolute -bottom-24 right-0 size-72 animate-float rounded-full bg-sky/10 blur-3xl [animation-delay:-4s] md:size-[26rem]" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading label="Log" title="Strangers who don’t stay strangers." dark spacing="tight" />
            <Reveal delay={0.1}>
              <div className="space-y-4 text-base leading-relaxed text-sand/80 sm:text-lg">
                <p>
                  Every trip starts with a group of people who happen to be going to the same
                  mountain at the same time. By night two around a campfire, they&rsquo;re
                  planning the next one.
                </p>
                <p>
                  Our batches are small by design. You&rsquo;ll know everyone&rsquo;s name before
                  the first trail marker. And when the trip ends, the group chat doesn&rsquo;t.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="/trips" size="lg" className="w-full sm:w-auto">
                Find your batch
              </Button>
              <Button href="/about" size="lg" variant="outlineLight" className="w-full sm:w-auto">
                Meet the team
              </Button>
            </Reveal>
          </div>

          <div className="relative">
            <Stagger stagger={0.08} className="grid grid-cols-3 gap-3 sm:gap-4">
              {images.map((src, i) => (
                <StaggerItem key={src} variant="scale" className={cn(i % 3 === 1 && 'mt-8 sm:mt-12')}>
                  <Parallax
                    speed={i % 2 === 0 ? 0.06 : 0.1}
                    className="aspect-3/4 rounded-2xl shadow-lift sm:rounded-3xl"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 15vw, 30vw"
                      className="object-cover"
                    />
                  </Parallax>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal
              variant="scale"
              delay={0.5}
              className="glass-dark absolute -bottom-4 left-3 flex items-center gap-3 rounded-2xl px-4 py-3 ring-1 ring-white/15 sm:left-6"
            >
              <Users size={20} aria-hidden="true" className="text-sunset" />
              <p className="text-sm font-semibold text-sand">8 to 12 travellers per batch</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
