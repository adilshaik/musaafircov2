import { cn } from '@/lib/utils'

interface TravellerAvatarProps {
  name: string
  size?: 'sm' | 'md'
}

const sizeClasses = { sm: 'size-9 text-lg', md: 'size-11 text-xl' }

// Initial in a tinted circle; decorative, the name is always shown beside it
export default function TravellerAvatar({ name, size = 'md' }: TravellerAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-forest font-accent text-sand',
        sizeClasses[size]
      )}
    >
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  )
}
