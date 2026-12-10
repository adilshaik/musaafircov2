import { cn } from '@/lib/utils'

// 16px text prevents iOS focus-zoom; 48px min height meets touch targets
export function fieldClasses(error?: string, extra?: string) {
  return cn(
    'w-full rounded-2xl border bg-white px-4 text-base text-forest placeholder:text-stone/70',
    'transition-[border-color,box-shadow] duration-200 ease-out focus:outline-none',
    'disabled:cursor-not-allowed disabled:bg-sand-dark disabled:opacity-70',
    error
      ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
      : 'border-stone/30 hover:border-stone/50 focus:border-sunset focus:ring-4 focus:ring-sunset/20',
    extra
  )
}

export const labelClasses = 'text-sm font-semibold text-forest'
