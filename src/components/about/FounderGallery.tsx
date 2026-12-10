'use client'

import { useMemo, useState } from 'react'
import { Expand } from 'lucide-react'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SafeImage from '@/components/ui/SafeImage'
import GalleryLightbox from '@/components/trips/GalleryLightbox'
import type { FounderGalleryItem } from '@/types/founder'

// Alternating aspect ratios give the column layout a masonry rhythm
const aspects = ['aspect-4/5', 'aspect-square', 'aspect-4/3', 'aspect-3/4']

interface FounderGalleryProps {
  photos: FounderGalleryItem[]
  title: string
}

// Masonry grid of captioned photos; tapping one opens the shared lightbox
export default function FounderGallery({ photos, title }: FounderGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const urls = useMemo(() => photos.map((photo) => photo.url), [photos])

  return (
    <>
      <Stagger className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {photos.map((photo, index) => (
          <StaggerItem key={`${index}-${photo.url}`} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open photo ${index + 1} of ${photos.length} full screen${photo.caption ? `: ${photo.caption}` : ''}`}
              className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-sand-dark shadow-soft focus-ring ${aspects[index % aspects.length]}`}
            >
              <SafeImage
                src={photo.url}
                alt={photo.caption || `${title} photo ${index + 1}`}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                className="transition-transform duration-700 ease-out-expo group-hover:scale-105 group-active:scale-105"
              />
              {photo.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest/80 to-transparent p-3 pt-10 text-left text-sm font-semibold text-white sm:p-4 sm:pt-12">
                  {photo.caption}
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 flex size-9 items-center justify-center rounded-full bg-forest/60 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand size={16} />
              </span>
            </button>
          </StaggerItem>
        ))}
      </Stagger>

      <GalleryLightbox
        images={urls}
        title={title}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
