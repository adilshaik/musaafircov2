import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  size?: number
  className?: string
}

export default function StarRating({ rating, size = 14, className }: StarRatingProps) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className={cn('flex gap-0.5', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden="true"
          className={i < rating ? 'text-sunset fill-sunset' : 'text-stone/30'}
        />
      ))}
    </div>
  )
}
