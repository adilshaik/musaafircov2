'use client'

import { useInView } from 'framer-motion'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'

// Returns a callback ref plus the state to pass to `animate`.
// Drives reveal animations without hiding SSR content: elements start visible and are only
// hidden after mount if they sit below the fold, so no-JS / slow JS / already-visible content never blinks.
export default function useScrollReveal<T extends HTMLElement>(once: boolean) {
  const elRef = useRef<T | null>(null)
  const ref = useCallback((el: T | null) => {
    elRef.current = el
  }, [])
  const [armed, setArmed] = useState(false)
  const inView = useInView(elRef, { once, margin: '0px 0px -8% 0px' })

  useLayoutEffect(() => {
    const el = elRef.current
    if (!el) return
    const { top, bottom } = el.getBoundingClientRect()
    if (top >= window.innerHeight * 0.92 || bottom <= 0) setArmed(true)
  }, [])

  return { ref, state: armed && !inView ? ('hidden' as const) : ('shown' as const) }
}
