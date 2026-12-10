import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'article'
  label?: string
  dark?: boolean
}

export default function Section({
  as: Tag = 'section',
  label,
  dark = false,
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn('py-section', dark ? 'bg-forest text-sand' : 'bg-sand', className)}
      {...props}
    >
      {label && (
        <div className="mx-auto mb-3 w-full max-w-7xl px-gutter 2xl:max-w-[88rem]">
          <p
            className={cn(
              'text-xs font-semibold uppercase tracking-[0.2em]',
              dark ? 'text-sunset' : 'text-sunset-dark'
            )}
          >
            {label}
          </p>
        </div>
      )}
      {children}
    </Tag>
  )
}
