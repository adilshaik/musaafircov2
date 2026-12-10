'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import Collapsible from '@/components/trips/Collapsible'
import { cn } from '@/lib/utils'

interface TripFaqProps {
  faqs: { q: string; a: string }[]
}

// Single-open accordion
export default function TripFaq({ faqs }: TripFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <ul className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        return (
          <Reveal key={`${index}-${faq.q}`} as="li" variant="up">
            <div
              className={cn(
                'overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-inset transition-shadow duration-300',
                isOpen ? 'ring-sunset/40' : 'ring-transparent'
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 p-4 text-left font-semibold text-forest transition-colors hover:text-sunset-dark focus-ring sm:p-5"
              >
                <span className="min-w-0 wrap-break-word">{faq.q}</span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={cn('shrink-0 text-stone transition-transform duration-300', isOpen && 'rotate-180')}
                />
              </button>
              <Collapsible open={isOpen}>
                <p id={panelId} className="px-4 pb-5 text-base leading-relaxed whitespace-pre-line text-stone wrap-break-word sm:px-5">
                  {faq.a}
                </p>
              </Collapsible>
            </div>
          </Reveal>
        )
      })}
    </ul>
  )
}
