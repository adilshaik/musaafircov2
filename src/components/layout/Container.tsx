import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  narrow?: boolean
}

// Width-capped, fluid-gutter wrapper; stops growing on ultra-wide screens
export default function Container({
  children,
  className,
  narrow = false,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-gutter',
        narrow ? 'max-w-3xl' : 'max-w-7xl 2xl:max-w-[88rem]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
