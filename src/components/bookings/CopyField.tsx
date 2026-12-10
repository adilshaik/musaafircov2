'use client'

import { AnimatePresence, m } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface CopyFieldProps {
  label: string
  /** Text shown in the field. */
  display: string
  /** Text placed on the clipboard; defaults to `display`. */
  copyValue?: string
  className?: string
}

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_RESET_MS = 2000

// Fallback for browsers without the async clipboard API: select a temporary readonly textarea and copy
function copyWithSelection(text: string): boolean {
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true
  field.className = 'fixed -left-[9999px] top-0'
  document.body.appendChild(field)
  field.select()
  const ok = document.execCommand('copy')
  field.remove()
  return ok
}

// Whole row is one 56px tap target that copies its value and confirms with an animated check
export default function CopyField({ label, display, copyValue = display, className }: CopyFieldProps) {
  const [copy, setCopy] = useState<CopyState>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const timer = setTimeout(() => setCopy('idle'), COPY_RESET_MS)
    return () => clearTimeout(timer)
  }, [copy])

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(copyValue)
      } else if (!copyWithSelection(copyValue)) {
        throw new Error('copy unsupported')
      }
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  const copied = copy === 'copied'

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label}: ${display}`}
        className={cn(
          'flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2 text-left',
          'transition-[border-color,background-color,transform] duration-200 ease-out-expo active:scale-[0.98]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2',
          copied ? 'border-emerald-500 bg-emerald-50' : 'border-stone/15 bg-sand-dark hover:border-sunset/50'
        )}
      >
        <span className="min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-wider text-stone">{label}</span>
          <span className="block break-all text-base font-semibold text-forest">{display}</span>
        </span>
        <span
          className={cn(
            'flex shrink-0 items-center gap-1.5 text-sm font-semibold',
            copied ? 'text-emerald-700' : 'text-sunset-dark'
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={copied ? 'done' : 'copy'}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 28 }}
              className="flex"
            >
              {copied ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
            </m.span>
          </AnimatePresence>
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <p role="status" className="sr-only">
        {copied && `${label} copied`}
        {copy === 'failed' && `Could not copy. Please select the ${label} manually.`}
      </p>
      {copy === 'failed' && (
        <p className="mt-1 animate-fade-in-up text-sm text-red-700">
          Could not copy automatically. Select the {label} and copy it:{' '}
          <code className="select-all break-all font-semibold">{copyValue}</code>
        </p>
      )}
    </div>
  )
}
