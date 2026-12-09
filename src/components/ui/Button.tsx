import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonOwnProps {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

type ButtonAsButtonProps = ButtonOwnProps &
  ComponentProps<'button'> & { href?: undefined }

type ButtonAsLinkProps = ButtonOwnProps &
  Omit<ComponentProps<typeof Link>, 'className'> & { className?: string }

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-sunset text-white hover:bg-sunset-dark active:bg-sunset-dark shadow-sm',
  outline:
    'border-2 border-forest text-forest hover:bg-forest hover:text-sand transition-colors',
  ghost: 'text-forest hover:bg-sand-dark transition-colors',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  )

  if (rest.href !== undefined) {
    return <Link {...rest} className={classes} />
  }

  return <button {...rest} className={classes} />
}
