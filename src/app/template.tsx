import type { ReactNode } from 'react'

// Re-mounts on every navigation, replaying the CSS page-enter animation (skipped for reduced motion in globals.css)
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>
}
