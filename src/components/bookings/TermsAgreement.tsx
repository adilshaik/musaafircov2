import { ScrollText } from 'lucide-react'
import type { BookingTerms } from '@/lib/forms/types'

interface TermsAgreementProps {
  terms: BookingTerms
  /** The agreement checkbox, rendered beneath the scrollable terms. */
  children: React.ReactNode
}

export default function TermsAgreement({ terms, children }: TermsAgreementProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <div
          role="region"
          aria-label={terms.title}
          tabIndex={0}
          className="max-h-72 space-y-5 overflow-y-auto overscroll-contain rounded-2xl border border-stone/20 bg-sand p-4 pb-10 text-base leading-relaxed text-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset sm:text-sm"
        >
          <h3 className="flex items-center gap-2 font-semibold text-forest">
            <ScrollText size={18} aria-hidden="true" className="text-sunset-dark" />
            {terms.title}
          </h3>
          {terms.clauses.map((clause) => (
            <div key={clause.heading}>
              <h4 className="font-semibold text-forest">{clause.heading}</h4>
              <p className="mt-1">{clause.body}</p>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-px bottom-px h-10 rounded-b-2xl bg-linear-to-t from-sand to-transparent"
        />
      </div>
      {children}
    </div>
  )
}
