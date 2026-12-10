import { cn } from '@/lib/utils'

interface SectionCardProps {
  children: React.ReactNode
  className?: string
}

export default function SectionCard({ children, className }: SectionCardProps) {
  return <div className={cn('rounded-3xl bg-white p-5 shadow-soft sm:p-6', className)}>{children}</div>
}
