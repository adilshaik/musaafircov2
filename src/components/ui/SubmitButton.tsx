'use client'

import { useFormStatus } from 'react-dom'
import Button from '@/components/ui/Button'

interface SubmitButtonProps {
  children: React.ReactNode
  pendingLabel: string
  size?: 'sm' | 'md' | 'lg'
}

export default function SubmitButton({
  children,
  pendingLabel,
  size = 'lg',
}: SubmitButtonProps) {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" size={size} fullWidth disabled={pending} aria-busy={pending}>
      {pending ? pendingLabel : children}
    </Button>
  )
}
