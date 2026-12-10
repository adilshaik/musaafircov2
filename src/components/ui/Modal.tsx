'use client'

import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { AnimatePresence, m, useDragControls, type PanInfo } from 'framer-motion'
import { useId, useRef } from 'react'
import useDialogBehavior from '@/components/ui/useDialogBehavior'
import useMediaQuery from '@/components/motion/useMediaQuery'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-xl',
  lg: 'sm:max-w-2xl',
}

const DISMISS_OFFSET = 110
const DISMISS_VELOCITY = 600

// Bottom sheet (drag-to-dismiss) on mobile, centred scale-in dialog from sm: up
export default function Modal({
  open,
  onClose,
  title,
  children,
  size = 'md',
}: ModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 640px)')
  const dragControls = useDragControls()

  useDialogBehavior({ open, onClose, containerRef: dialogRef, initialFocusRef: contentRef })

  const handleDragEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.y > DISMISS_OFFSET || info.velocity.y > DISMISS_VELOCITY) onClose()
  }

  const hidden = reduceMotion
    ? { opacity: 0 }
    : isDesktop
      ? { opacity: 0, scale: 0.94, y: 12 }
      : { y: '100%' }
  const shown = reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 380, damping: 36, mass: 0.9 }
            }
            drag={isDesktop || reduceMotion ? false : 'y'}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={handleDragEnd}
            className={cn(
              'relative flex w-full flex-col bg-white shadow-[0_-12px_60px_rgba(26,36,33,0.25)] focus:outline-none',
              'max-h-[90dvh] rounded-t-3xl sm:max-h-[85vh] sm:rounded-3xl',
              sizeClasses[size]
            )}
          >
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="shrink-0 touch-none select-none sm:touch-auto"
            >
              <div aria-hidden="true" className="flex justify-center pt-3 pb-1 sm:hidden">
                <div className="h-1.5 w-12 rounded-full bg-stone/30" />
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-stone/10 px-5 py-3 sm:px-6 sm:py-4">
                <h2 id={titleId} className="font-display text-xl font-semibold text-forest sm:text-2xl">
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Close dialog"
                  className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-stone transition-colors hover:bg-sand-dark hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset cursor-pointer"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div
              ref={contentRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
            >
              {children}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
