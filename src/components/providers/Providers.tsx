'use client'

import { SessionProvider } from 'next-auth/react'
import type { ReactNode } from 'react'
import MotionProvider from '@/components/providers/MotionProvider'
import ScrollProgress from '@/components/providers/ScrollProgress'

interface ProvidersProps {
  children: ReactNode
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      <MotionProvider>
        <ScrollProgress />
        {children}
      </MotionProvider>
    </SessionProvider>
  )
}
