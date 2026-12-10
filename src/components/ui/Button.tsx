import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import Spinner from '@/components/ui/Spinner'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'outlineLight' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonOwnProps {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

type ButtonAsButtonProps = ButtonOwnProps &
  ComponentProps<'button'> & { href?: undefined }

type ButtonAsLinkProps = ButtonOwnProps &
  Omit<ComponentProps<typeof Link>, 'className'> & { className?: string }

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-sunset text-white shadow-[0_6px_20px_rgba(217,119,6,0.3)] hover:bg-sunset-dark hover:-translate-y-0.5 hover:shadow-glow active:bg-sunset-dark',
  outline:
    'border-2 border-forest text-forest hover:bg-forest hover:text-sand active:bg-forest active:text-sand',
  outlineLight:
    'border-2 border-sand/60 bg-white/5 text-sand backdrop-blur-sm hover:border-sand hover:bg-sand hover:text-forest active:bg-sand active:text-forest',
  ghost: 'text-forest hover:bg-sand-dark active:bg-sand-dark',
}

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-11 px-5 py-2 text-sm',
  md: 'min-h-12 px-7 py-3 text-base',
  lg: 'min-h-14 px-9 py-4 text-base sm:text-lg',
}

// Pill button/link with spring press, sheen sweep on primary, loading state and icon slots
export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    'group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-sans font-semibold whitespace-nowrap',
    'transition-[transform,box-shadow,background-color,color,border-color] duration-300 ease-out-expo active:scale-[0.97] active:duration-100',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    loading && 'pointer-events-none',
    className
  )

  const content = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-18deg] bg-white/30 transition-transform duration-700 ease-out-expo group-hover:translate-x-[450%] group-focus-visible:translate-x-[450%] group-active:translate-x-[450%]"
        />
      )}
      {loading ? <Spinner size="sm" /> : leadingIcon}
      <span className="relative">{children}</span>
      {trailingIcon && (
        <span className="relative transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-focus-visible:translate-x-1">
          {trailingIcon}
        </span>
      )}
    </>
  )

  if (rest.href !== undefined) {
    return (
      <Link {...rest} aria-busy={loading || undefined} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button
      {...rest}
      disabled={rest.disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </button>
  )
}
