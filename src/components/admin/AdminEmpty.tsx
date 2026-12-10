import type { ReactNode } from 'react'

interface AdminEmptyProps {
  children: ReactNode
}

export default function AdminEmpty({ children }: AdminEmptyProps) {
  return <div className="rounded-3xl bg-white p-8 text-center text-stone shadow-soft">{children}</div>
}
