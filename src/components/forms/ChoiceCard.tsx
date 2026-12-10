import { Check } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ChoiceCardProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'children'> {
  type: 'checkbox' | 'radio'
  /** Content next to the indicator; the whole card is the tap target. */
  children: ReactNode
  invalid?: boolean
}

// Tappable card around a native checkbox/radio: >=48px tall, animated indicator, visible keyboard focus
export default function ChoiceCard({ type, children, invalid = false, disabled, ...inputProps }: ChoiceCardProps) {
  return (
    <label
      className={cn(
        'group flex min-h-12 items-start gap-3 rounded-2xl border-2 bg-white p-3.5 text-base text-forest',
        'transition-[border-color,background-color,box-shadow,transform] duration-200 ease-out-expo',
        'has-checked:border-sunset has-checked:bg-sunset/5 has-focus-visible:ring-2 has-focus-visible:ring-sunset has-focus-visible:ring-offset-2',
        invalid ? 'border-red-500' : 'border-stone/20',
        disabled
          ? 'cursor-not-allowed opacity-50'
          : 'cursor-pointer hover:border-sunset/60 active:scale-[0.99]'
      )}
    >
      <input type={type} disabled={disabled} className="peer sr-only" {...inputProps} />
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 flex size-6 shrink-0 items-center justify-center border-2 border-stone/40 bg-white text-white',
          'transition-colors duration-200 group-has-checked:border-sunset group-has-checked:bg-sunset',
          type === 'radio' ? 'rounded-full' : 'rounded-lg'
        )}
      >
        <Check
          size={14}
          strokeWidth={3.5}
          className="scale-0 transition-transform duration-300 ease-spring group-has-checked:scale-100"
        />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  )
}
