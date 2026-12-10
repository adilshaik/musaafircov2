import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MarqueeSpeed = 'slow' | 'normal' | 'fast'

interface MarqueeProps {
  children: ReactNode
  speed?: MarqueeSpeed
  reverse?: boolean
  pauseOnHover?: boolean
  className?: string
}

const speedClasses: Record<MarqueeSpeed, string> = {
  slow: '[--marquee-duration:70s]',
  normal: '[--marquee-duration:40s]',
  fast: '[--marquee-duration:22s]',
}

// Seamless CSS marquee: children are rendered twice, the clone is hidden from assistive tech
export default function Marquee({
  children,
  speed = 'normal',
  reverse = false,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const track = cn(
    'flex w-max animate-marquee motion-reduce:animate-none',
    speedClasses[speed],
    reverse && '[animation-direction:reverse]',
    pauseOnHover && 'group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]'
  )
  const group = 'flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10'

  return (
    <div
      className={cn(
        'group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto',
        className
      )}
    >
      <div className={track}>
        <div className={group}>{children}</div>
        <div className={group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
