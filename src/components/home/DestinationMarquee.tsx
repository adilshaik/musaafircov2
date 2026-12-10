import { Mountain } from 'lucide-react'
import Marquee from '@/components/motion/Marquee'

const places = [
  'Kedarkantha',
  'Hampta Pass',
  'Spiti Valley',
  'Triund',
  'Kheerganga',
  'Gokarna',
  'Rishikesh',
  'Jaisalmer',
  'Hampi',
  'Coorg',
  'Tungnath',
  'Brahmatal',
  'Dzukou Valley',
  'Valley of Flowers',
  'Sandakphu',
  'Goa',
]

export default function DestinationMarquee() {
  return (
    <section aria-label="Places we travel to" className="overflow-hidden bg-forest py-6 sm:py-8">
      <Marquee speed="slow">
        {places.map((place) => (
          <span
            key={place}
            className="flex items-center gap-6 whitespace-nowrap font-accent text-4xl tracking-wide text-sand/90 sm:gap-10 sm:text-6xl"
          >
            {place}
            <Mountain aria-hidden="true" className="size-6 text-sunset sm:size-8" />
          </span>
        ))}
      </Marquee>
    </section>
  )
}
