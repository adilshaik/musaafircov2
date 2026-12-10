import type { ReactNode } from 'react'

// Shared wrapper for route loading states: announces busy status to assistive tech
export default function LoadingShell({ children }: { children: ReactNode }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      {children}
    </div>
  )
}
