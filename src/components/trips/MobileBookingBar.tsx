'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, m, useScroll } from 'framer-motion'

// The bar appears once the user has scrolled past most of the first screen (the hero)
const REVEAL_VIEWPORT_RATIO = 0.75

interface MobileBookingBarProps {
  children: React.ReactNode
}

// Bottom bar for phones and tablets; slides in after the hero, respects the home-indicator safe area
export default function MobileBookingBar({ children }: MobileBookingBarProps) {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sync = (y: number) => setVisible(y > window.innerHeight * REVEAL_VIEWPORT_RATIO)
    sync(scrollY.get())
    return scrollY.on('change', sync)
  }, [scrollY])

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-stone/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lift glass lg:hidden"
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  )
}
