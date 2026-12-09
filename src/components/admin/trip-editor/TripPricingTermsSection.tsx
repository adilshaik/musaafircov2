import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import TermsClausesEditor from '@/components/admin/TermsClausesEditor'
import { errorOf } from '@/components/admin/fieldErrors'
import type { DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'
import type { TermsTemplate } from '@/types/terms'

interface TripPricingTermsSectionProps extends DraftSectionProps {
  templates: TermsTemplate[]
}

const CONFIRM_REPLACE = 'Replace the clauses you edited with the selected template?'

export default function TripPricingTermsSection({ draft, onChange, errors, templates }: TripPricingTermsSectionProps) {
  const template = templates.find((t) => t.id === draft.termsTemplateId)
  const customised = template !== undefined && JSON.stringify(template.clauses) !== JSON.stringify(draft.terms)

  const chooseTemplate = (id: string) => {
    const next = templates.find((t) => t.id === id)
    if (!next) {
      onChange({ termsTemplateId: '' })
      return
    }
    if (customised && !window.confirm(CONFIRM_REPLACE)) return
    onChange({ termsTemplateId: next.id, terms: next.clauses })
  }

  return (
    <>
      <EditorSection id="pricing" title="Pricing" description="Added on top of the price at booking.">
        <div className="max-w-xs">
          <Input
            label="GST (%)"
            id="gstPercent"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            step="0.01"
            value={draft.gstPercent}
            onChange={(event) => onChange({ gstPercent: event.target.value })}
            error={errorOf(errors, 'gstPercent')}
          />
        </div>
      </EditorSection>

      <EditorSection
        id="terms"
        title="Booking terms"
        description="Choosing a template copies its clauses into this trip. Later changes to the template do not affect it."
      >
        <Select
          label="Template"
          id="termsTemplateId"
          value={draft.termsTemplateId}
          onChange={(event) => chooseTemplate(event.target.value)}
          error={errorOf(errors, 'termsTemplateId')}
        >
          <option value="">No template</option>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </Select>
        {template && (
          <div className="flex flex-wrap items-center gap-3">
            {customised ? <Badge variant="sunset">Customised</Badge> : <Badge variant="stone">Matches template</Badge>}
            {customised && (
              <Button type="button" variant="outline" size="sm" onClick={() => onChange({ terms: template.clauses })}>
                Reset from template
              </Button>
            )}
          </div>
        )}
        <TermsClausesEditor name="terms" clauses={draft.terms} onChange={(terms) => onChange({ terms })} errors={errors} />
      </EditorSection>
    </>
  )
}
