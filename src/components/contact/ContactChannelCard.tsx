import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Pressable from '@/components/motion/Pressable'
import StaggerItem from '@/components/motion/StaggerItem'

interface ContactChannelCardProps {
  href: string
  label: string
  detail: string
  icon: ReactNode
  iconClassName: string
  external?: boolean
}

// Full-width tap target (>= 80px tall) with a spring press; opens in a new tab when external
export default function ContactChannelCard({
  href,
  label,
  detail,
  icon,
  iconClassName,
  external = false,
}: ContactChannelCardProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <StaggerItem className="h-full">
      <Pressable lift className="h-full">
        <a
          href={href}
          {...externalProps}
          className="group flex min-h-20 h-full items-center gap-4 rounded-3xl bg-white p-4 shadow-soft transition-shadow duration-300 hover:shadow-lift focus-ring"
        >
          <span
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ease-spring group-hover:scale-110 group-hover:-rotate-6 ${iconClassName}`}
          >
            {icon}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-forest">{label}</span>
            <span className="block break-words text-sm text-stone">{detail}</span>
          </span>
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="shrink-0 text-stone transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </Pressable>
    </StaggerItem>
  )
}
