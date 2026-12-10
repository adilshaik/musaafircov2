import type { ReactNode } from 'react'

// Shared busy wrapper for route loading states
export default function LoadingFrame({ children }: { children: ReactNode }) {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-6 md:space-y-8">
      <span className="sr-only">Loading</span>
      {children}
    </div>
  )
}
