import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'
import SectionLabel from '@/components/shared/SectionLabel'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  dark?: boolean
  spacing?: 'default' | 'tight' | 'none'
}

const spacingClasses = {
  default: 'mb-10 md:mb-14',
  tight: 'mb-6',
  none: '',
}

// Eyebrow label, masked fluid heading and optional lead paragraph shared by the marketing sections
export default function SectionHeading({
  label,
  title,
  description,
  dark = false,
  spacing = 'default',
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', spacingClasses[spacing])}>
      <SectionLabel dark={dark}>{label}</SectionLabel>
      <SplitText
        text={title}
        className={cn('font-display text-fluid-h2 font-bold', dark ? 'text-sand' : 'text-forest')}
      />
      {description && (
        <Reveal delay={0.15}>
          <p className={cn('mt-4 text-fluid-lead', dark ? 'text-sand/75' : 'text-stone')}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
