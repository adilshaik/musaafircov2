'use client'

import { useSyncExternalStore } from 'react'

// Subscribes to a CSS media query; returns `serverValue` during SSR and hydration to avoid mismatches
export default function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  )
}
