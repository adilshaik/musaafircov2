import Link from 'next/link'
import { Quote } from 'lucide-react'
import type { Testimonial } from '@/types/testimonial'
import Reveal from '@/components/motion/Reveal'
import Parallax from '@/components/motion/Parallax'
import Pressable from '@/components/motion/Pressable'
import SafeImage from '@/components/ui/SafeImage'
import StarRating from '@/components/reviews/StarRating'
import { cn } from '@/lib/utils'

interface StoryCardProps {
  story: Testimonial
  /** Varies the photo ratio so the grid reads as masonry. */
  index: number
  priority?: boolean
}

const photoRatios = ['aspect-4/3', 'aspect-4/5', 'aspect-square']

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function StoryCard({ story, index, priority = false }: StoryCardProps) {
  const ratio = photoRatios[index % photoRatios.length]

  return (
    <Pressable lift className="h-full">
      <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
        <Reveal variant="mask" duration={1} className="relative">
          <Parallax className={cn('w-full bg-forest', ratio)} speed={0.06}>
            {story.photo ? (
              <SafeImage
                src={story.photo}
                alt=""
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                priority={priority}
              />
            ) : (
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-forest-light to-forest" />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest/60 to-transparent"
            />
          </Parallax>
          <span className="glass-dark absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full px-3 py-1.5 text-xs font-semibold text-sand">
            {story.trip}
          </span>
        </Reveal>

        <div className="relative flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StarRating rating={story.rating} size={16} />
            <time dateTime={story.date} className="text-xs font-semibold text-stone">
              {dateFormat.format(new Date(story.date))}
            </time>
          </div>

          <blockquote className="relative flex-1 font-display text-base italic leading-relaxed text-forest/85 sm:text-lg">
            <Quote aria-hidden="true" size={28} className="mb-2 text-sunset/40" />
            {story.text}
          </blockquote>

          <figcaption className="flex items-center gap-3 border-t border-stone/15 pt-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sunset/15 text-xs font-bold text-sunset-dark">
              {story.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-forest">{story.name}</span>
              {story.tripSlug ? (
                <Link
                  href={`/trips/${story.tripSlug}`}
                  className="flex min-h-11 items-center truncate text-xs font-semibold text-sunset-dark underline-offset-4 hover:underline focus-ring"
                >
                  {story.trip}
                </Link>
              ) : (
                <span className="block truncate text-xs text-stone">{story.trip}</span>
              )}
            </span>
          </figcaption>
        </div>
      </figure>
    </Pressable>
  )
}
