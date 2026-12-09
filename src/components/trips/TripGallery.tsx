import SafeImage from '@/components/ui/SafeImage'
import { cn } from '@/lib/utils'

interface TripGalleryProps {
  images: string[]
  title: string
}

export default function TripGallery({ images, title }: TripGalleryProps) {
  const single = images.length === 1
  return (
    <ul className={cn('grid gap-3', single ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3')}>
      {images.map((src, index) => (
        <li
          key={`${index}-${src}`}
          className={cn('relative overflow-hidden rounded-2xl bg-sand-dark', single ? 'aspect-video' : 'aspect-4/3')}
        >
          <SafeImage
            src={src}
            alt={`${title} photo ${index + 1}`}
            sizes={single ? '(max-width: 1024px) 100vw, 60vw' : '(max-width: 768px) 50vw, 33vw'}
          />
        </li>
      ))}
    </ul>
  )
}
