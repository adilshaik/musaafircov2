import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Parallax from '@/components/motion/Parallax'
import Reveal from '@/components/motion/Reveal'

export interface Destination {
  name: string
  tagline: string
  image: string
  href: string
}

interface DestinationCardProps {
  destination: Destination
  delay?: number
}

// Tall photo card: mask reveal, scroll parallax, always-visible arrow cue and press feedback
export default function DestinationCard({ destination, delay = 0 }: DestinationCardProps) {
  return (
    <Reveal variant="mask" delay={delay} duration={1}>
      <Link
        href={destination.href}
        className="group relative block aspect-3/4 overflow-hidden rounded-3xl bg-forest transition-transform duration-300 ease-out-expo active:scale-[0.98] focus-ring"
      >
        <Parallax className="absolute inset-0" speed={0.08}>
          <Image
            src={destination.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 40vw, 68vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110 group-focus-visible:scale-110"
          />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-forest/90 via-forest/25 to-transparent" />
        <span
          aria-hidden="true"
          className="glass-dark absolute right-4 top-4 flex size-11 items-center justify-center rounded-full text-sand ring-1 ring-white/20 transition-transform duration-300 ease-out-expo group-hover:rotate-12 group-hover:scale-110"
        >
          <ArrowUpRight size={20} />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="font-display text-fluid-h3 font-bold text-white">{destination.name}</h3>
          <p className="mt-1 text-sm text-white/85 sm:text-base">{destination.tagline}</p>
        </div>
      </Link>
    </Reveal>
  )
}
