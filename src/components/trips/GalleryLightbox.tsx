'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'
import useDialogBehavior from '@/components/ui/useDialogBehavior'

const SWIPE_OFFSET = 80
const SWIPE_VELOCITY = 500
const SLIDE_SHIFT = 60

const controlClasses =
  'flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30 focus-ring'

interface GalleryLightboxProps {
  images: string[]
  title: string
  /** Index being shown, or null while closed. */
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

// Full-screen viewer: swipe/drag, arrow keys and Escape; focus is trapped while open
export default function GalleryLightbox({
  images,
  title,
  index,
  onIndexChange,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const [direction, setDirection] = useState(1)
  const open = index !== null
  const count = images.length

  useDialogBehavior({ open, onClose, containerRef: dialogRef })

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null) return
      setDirection(step)
      onIndexChange((index + step + count) % count)
    },
    [index, count, onIndexChange]
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  const handleDragEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_OFFSET || info.velocity.x < -SWIPE_VELOCITY) go(1)
    else if (info.offset.x > SWIPE_OFFSET || info.velocity.x > SWIPE_VELOCITY) go(-1)
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col bg-forest/95 backdrop-blur-md focus:outline-none"
        >
          <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
            <p aria-live="polite" className="text-sm font-semibold text-white">
              {index + 1} / {count}
            </p>
            <button type="button" onClick={onClose} aria-label="Close gallery" className={controlClasses}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <m.div
                key={index}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir * SLIDE_SHIFT }),
                  center: { opacity: 1, x: 0 },
                  exit: (dir: number) => ({ opacity: 0, x: dir * -SLIDE_SHIFT }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 32 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <SafeImage
                  src={images[index]}
                  alt={`${title} photo ${index + 1} of ${count}`}
                  sizes="100vw"
                  className="object-contain!"
                />
              </m.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className={`${controlClasses} absolute left-[max(0.75rem,env(safe-area-inset-left))] top-1/2 z-10 -translate-y-1/2`}
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className={`${controlClasses} absolute right-[max(0.75rem,env(safe-area-inset-right))] top-1/2 z-10 -translate-y-1/2`}
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <div className="h-[max(1rem,env(safe-area-inset-bottom))]" />
        </m.div>
      )}
    </AnimatePresence>
  )
}
