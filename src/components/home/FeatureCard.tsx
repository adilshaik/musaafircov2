import type { LucideIcon } from 'lucide-react'
import Pressable from '@/components/motion/Pressable'
import { cn } from '@/lib/utils'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  body: string
  dark?: boolean
}

// Icon + title + body card with spring press, hover lift and an icon tilt that also fires on keyboard focus
export default function FeatureCard({ icon: Icon, title, body, dark = false }: FeatureCardProps) {
  return (
    <Pressable lift className="group h-full">
      <article
        className={cn(
          'relative h-full overflow-hidden rounded-3xl p-6 transition-shadow duration-300 sm:p-7',
          dark
            ? 'bg-forest-light ring-1 ring-white/10'
            : 'bg-white shadow-soft hover:shadow-lift focus-within:shadow-lift'
        )}
      >
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-32 rounded-full bg-sunset/10 transition-transform duration-500 ease-out-expo group-hover:scale-150"
        />
        <div className="relative mb-5 flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-sunset to-sunset-dark text-white shadow-glow transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
          <Icon size={26} aria-hidden="true" />
        </div>
        <h3
          className={cn(
            'relative mb-2 font-display text-fluid-h3 font-bold',
            dark ? 'text-sand' : 'text-forest'
          )}
        >
          {title}
        </h3>
        <p className={cn('relative text-base leading-relaxed', dark ? 'text-sand/75' : 'text-stone')}>
          {body}
        </p>
      </article>
    </Pressable>
  )
}
