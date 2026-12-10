import { cn } from '@/lib/utils'
import Reveal from '@/components/motion/Reveal'

interface SectionLabelProps {
  children: string
  dark?: boolean
  className?: string
}

// Eyebrow label with a trailing rule; dark selects the brighter sunset for forest backgrounds
export default function SectionLabel({
  children,
  dark = false,
  className,
}: SectionLabelProps) {
  const tone = dark ? 'text-sunset' : 'text-sunset-dark'

  return (
    <Reveal variant="left" className={cn('mb-3 flex items-center gap-3', className)}>
      <span className={cn('text-xs font-bold uppercase tracking-[0.3em]', tone)}>
        {children}
      </span>
      <span aria-hidden="true" className={cn('block h-px w-10 shrink-0 bg-current opacity-50', tone)} />
    </Reveal>
  )
}
