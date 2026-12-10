'use client'

import { useState } from 'react'
import { Expand } from 'lucide-react'
import HorizontalScroller from '@/components/motion/HorizontalScroller'
import SafeImage from '@/components/ui/SafeImage'
import GalleryLightbox from '@/components/trips/GalleryLightbox'

interface TripGalleryProps {
  images: string[]
  title: string
}

// Swipeable snap carousel; tapping a photo opens the full-screen lightbox
export default function TripGallery({ images, title }: TripGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const single = images.length === 1

  const tiles = images.map((src, index) => (
    <button
      key={`${index}-${src}`}
        type="button"
        onClick={() => setLightboxIndex(index)}
        aria-label={`Open photo ${index + 1} of ${images.length} full screen`}
        className="group relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-3xl bg-sand-dark shadow-soft focus-ring"
      >
        <SafeImage
          src={src}
          alt={`${title} photo ${index + 1}`}
          sizes={single ? '(max-width: 1024px) 100vw, 60vw' : '(max-width: 640px) 82vw, (max-width: 1024px) 58vw, 30vw'}
          className="transition-transform duration-700 ease-out-expo group-hover:scale-105 group-active:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-forest/60 text-white backdrop-blur-md"
        >
          <Expand size={18} />
        </span>
    </button>
  ))

  return (
    <>
      {single ? (
        <div className="max-w-3xl">{tiles}</div>
      ) : (
        <HorizontalScroller label="gallery photo" itemClassName="w-[82%] sm:w-[58%] lg:w-[44%]">
          {tiles}
        </HorizontalScroller>
      )}

      <GalleryLightbox
        images={images}
        title={title}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
