import { cn } from '@/lib/utils'

type AlertVariant = 'error' | 'info'

interface AlertProps {
  children: React.ReactNode
  variant?: AlertVariant
  className?: string
}

const variantClasses: Record<AlertVariant, string> = {
  error: 'border-red-200 bg-red-50 text-red-700',
  info: 'border-sunset/30 bg-sunset/10 text-sunset-dark',
}

export default function Alert({
  children,
  variant = 'error',
  className,
}: AlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-2xl border px-4 py-3 text-sm',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </div>
  )
}
