'use client'

import { useFormStatus } from 'react-dom'
import Button from '@/components/ui/Button'

interface AuthSubmitButtonProps {
  children: React.ReactNode
  pendingLabel: string
}

// Full-width submit that shows a spinner and the pending label while the form action runs
export default function AuthSubmitButton({ children, pendingLabel }: AuthSubmitButtonProps) {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" size="lg" fullWidth loading={pending}>
      {pending ? pendingLabel : children}
    </Button>
  )
}
