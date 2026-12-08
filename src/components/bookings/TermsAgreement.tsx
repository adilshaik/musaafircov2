import type { BookingTerms } from '@/lib/forms/types'

interface TermsAgreementProps {
  terms: BookingTerms
  /** The agreement checkbox, rendered beneath the scrollable terms. */
  children: React.ReactNode
}

export default function TermsAgreement({ terms, children }: TermsAgreementProps) {
  return (
    <div className="space-y-4">
      <div
        role="region"
        aria-label={terms.title}
        tabIndex={0}
        className="max-h-72 space-y-4 overflow-y-auto rounded-2xl border border-stone/20 bg-sand p-4 text-sm text-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
      >
        <h3 className="font-semibold text-forest">{terms.title}</h3>
        {terms.clauses.map((clause) => (
          <div key={clause.heading}>
            <h4 className="font-semibold text-forest">{clause.heading}</h4>
            <p className="mt-1">{clause.body}</p>
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}
