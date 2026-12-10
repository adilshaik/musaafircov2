import { Quote, Star } from 'lucide-react'
import type { Testimonial } from '@/types/testimonial'
import { cn } from '@/lib/utils'

interface TestimonialCardProps {
  testimonial: Testimonial
  dark?: boolean
}

export default function TestimonialCard({
  testimonial,
  dark = false,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        'relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-6 transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 active:scale-[0.98] sm:p-8',
        dark
          ? 'bg-forest-light ring-1 ring-white/10'
          : 'bg-white shadow-soft hover:shadow-lift'
      )}
    >
      <Quote
        aria-hidden="true"
        size={64}
        className="absolute -right-2 -top-2 text-sunset/10"
      />

      <div className="flex gap-0.5" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            aria-hidden="true"
            className={i < testimonial.rating ? 'fill-sunset text-sunset' : 'text-stone/30'}
          />
        ))}
      </div>

      <blockquote
        className={cn(
          'relative flex-1 font-display text-base italic leading-relaxed sm:text-lg',
          dark ? 'text-sand/85' : 'text-forest/85'
        )}
      >
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      <figcaption className="flex items-center gap-3 border-t border-stone/15 pt-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sunset/15">
          <span className="text-xs font-bold text-sunset-dark">{testimonial.initials}</span>
        </div>
        <div className="min-w-0">
          <p className={cn('truncate text-sm font-semibold', dark ? 'text-sand' : 'text-forest')}>
            {testimonial.name}
          </p>
          <p className={cn('truncate text-xs', dark ? 'text-sand/60' : 'text-stone')}>
            {testimonial.trip}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}
