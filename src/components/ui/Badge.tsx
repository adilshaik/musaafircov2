import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'sunset' | 'forest' | 'stone' | 'outline'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-sand-dark text-forest ring-forest/5',
  sunset: 'bg-sunset-dark text-white ring-white/10',
  forest: 'bg-forest text-sand ring-white/10',
  stone: 'bg-stone/10 text-stone ring-stone/10',
  outline: 'border border-stone text-stone bg-transparent ring-transparent',
}

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-wider ring-1 ring-inset',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
