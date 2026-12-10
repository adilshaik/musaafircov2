import type { ReactNode } from 'react'
import Container from '@/components/layout/Container'
import AdminNav from '@/components/admin/AdminNav'

interface AdminLayoutProps {
  children: ReactNode
}

// Shared admin frame: clears the fixed navbar and adds the section sub-nav above every page
export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-dvh bg-sand pt-24 pb-12 md:pt-28 md:pb-16">
      <Container className="space-y-6 md:space-y-8">
        <AdminNav />
        {children}
      </Container>
    </div>
  )
}
