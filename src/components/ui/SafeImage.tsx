'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Mountain } from 'lucide-react'
import { cn } from '@/lib/utils'
import { normalizeImageUrl } from '@/lib/image-url'

/** Remote hosts next/image may optimise. Keep in sync with images.remotePatterns in next.config.ts. */
const OPTIMISED_HOSTS = ['picsum.photos', 'images.unsplash.com', 'lh3.googleusercontent.com']

interface SafeImageProps {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}

/** Absolute http(s) URL or site-relative path. Anything else would make next/image throw. */
function isLoadable(src: string): boolean {
  return /^https?:\/\/\S+$/.test(src) || /^\/(?!\/)\S*$/.test(src)
}

function canOptimise(src: string): boolean {
  if (!/^https?:\/\//.test(src)) return true
  try {
    return OPTIMISED_HOSTS.includes(new URL(src).hostname)
  } catch {
    return false
  }
}

/**
 * Fills its relatively positioned parent. Shows a neutral placeholder when the
 * source is empty or fails to load, so admin-entered links never break a page.
 */
export default function SafeImage({ src: rawSrc, alt, sizes, priority, className }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>()
  const src = normalizeImageUrl(rawSrc)

  if (!src || !isLoadable(src) || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-forest-light to-forest text-sand/30"
      >
        <Mountain size={48} aria-hidden="true" />
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      unoptimized={!canOptimise(src)}
      onError={() => setFailedSrc(src)}
      className={cn('object-cover', className)}
    />
  )
}
