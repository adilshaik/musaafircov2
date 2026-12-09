import StringListEditor from '@/components/admin/StringListEditor'
import type { FieldErrors } from '@/components/admin/fieldErrors'
import { clauseFromText } from '@/lib/bookings/clause'

interface TermsClausesEditorProps {
  name: string
  clauses: string[]
  onChange: (clauses: string[]) => void
  errors: FieldErrors
}

function ClausePreview({ text, index }: { text: string; index: number }) {
  if (!text.trim()) return null
  const { heading, body } = clauseFromText(text, index)
  return (
    <div className="rounded-2xl border border-stone/15 bg-sand px-4 py-3 text-sm text-stone">
      <p className="text-xs font-semibold uppercase tracking-wider text-stone/70">Preview</p>
      <h4 className="mt-1 font-semibold text-forest">{heading}</h4>
      <p className="mt-1 whitespace-pre-line break-words">{body}</p>
    </div>
  )
}

export default function TermsClausesEditor({ name, clauses, onChange, errors }: TermsClausesEditorProps) {
  return (
    <StringListEditor
      name={name}
      label="Clauses"
      noun="clause"
      items={clauses}
      onChange={onChange}
      errors={errors}
      multiline
      placeholder="Cancellation: Cancel up to 15 days before departure for a full refund."
      hint="Start a clause with a short heading and a colon, like “Cancellation: …”. Travellers see the heading in bold above the text. Clauses without one are headed “Clause 1”, “Clause 2” and so on."
      renderExtra={(text, index) => <ClausePreview text={text} index={index} />}
    />
  )
}
