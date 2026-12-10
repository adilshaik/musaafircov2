'use client'

import { useFormStatus } from 'react-dom'
import Spinner from '@/components/ui/Spinner'

interface GoogleSubmitProps {
  icon: React.ReactNode
}

// Submit button for the Google form: shows a spinner while the redirect is in flight
export default function GoogleSubmit({ icon }: GoogleSubmitProps) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-full border-2 border-stone/25 bg-white px-6 text-base font-semibold text-forest shadow-soft transition-[transform,background-color,border-color] duration-200 ease-out-expo hover:border-forest/30 hover:bg-sand-dark active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2"
    >
      {pending ? <Spinner size="md" /> : icon}
      {pending ? 'Opening Google…' : 'Continue with Google'}
    </button>
  )
}
