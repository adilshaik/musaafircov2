'use client'

import useMediaQuery from '@/components/motion/useMediaQuery'

// True when the user asked the OS for reduced motion; false on the server
export default function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
