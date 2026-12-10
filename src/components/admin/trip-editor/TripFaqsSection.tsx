import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import RowControls from '@/components/admin/RowControls'
import { errorOf, listErrorOf } from '@/components/admin/fieldErrors'
import { moveItem, removeAt, updateAt } from '@/components/admin/listOps'
import type { DraftFaq, DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'

export default function TripFaqsSection({ draft, onChange, errors }: DraftSectionProps) {
  const faqs = draft.faqs
  const setFaqs = (next: DraftFaq[]) => onChange({ faqs: next })
  const listError = listErrorOf(errors, 'faqs')

  return (
    <EditorSection id="faqs" title="FAQs">
      <ul className="space-y-4">
        {faqs.map((faq, index) => (
          <li key={index} className="space-y-3 rounded-2xl border border-stone/15 bg-sand/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-forest">Question {index + 1}</h3>
              <RowControls
                noun="question"
                index={index}
                count={faqs.length}
                onMove={(offset) => setFaqs(moveItem(faqs, index, offset))}
                onRemove={() => setFaqs(removeAt(faqs, index))}
              />
            </div>
            <Input
              label="Question"
              id={`faqs.${index}.q`}
              value={faq.q}
              maxLength={300}
              onChange={(event) => setFaqs(updateAt(faqs, index, { ...faq, q: event.target.value }))}
              error={errorOf(errors, `faqs.${index}.q`)}
            />
            <Textarea
              label="Answer"
              id={`faqs.${index}.a`}
              value={faq.a}
              maxLength={2000}
              onChange={(event) => setFaqs(updateAt(faqs, index, { ...faq, a: event.target.value }))}
              error={errorOf(errors, `faqs.${index}.a`)}
            />
          </li>
        ))}
      </ul>
      {faqs.length === 0 && <p className="text-sm text-stone">No questions yet.</p>}
      {listError && (
        <p role="alert" className="text-sm text-red-700">
          {listError}
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="max-sm:w-full"
        leadingIcon={<Plus size={16} aria-hidden="true" />}
        onClick={() => setFaqs([...faqs, { q: '', a: '' }])}
      >
        Add question
      </Button>
    </EditorSection>
  )
}
