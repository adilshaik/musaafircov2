import type { LucideIcon } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'

interface TripSectionProps {
  id: string
  title: string
  icon?: LucideIcon
  children: React.ReactNode
}

// Anchor target for the section nav; scroll-mt clears the navbar plus the sticky nav
export default function TripSection({ id, title, icon: Icon, children }: TripSectionProps) {
  return (
    <section id={id} className="scroll-mt-32">
      <Reveal variant="blur">
        <h2 className="mb-6 flex items-center gap-3 font-display text-fluid-h3 font-bold text-forest md:mb-8">
          {Icon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-sunset/10 text-sunset-dark">
              <Icon size={20} aria-hidden="true" />
            </span>
          )}
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  )
}
