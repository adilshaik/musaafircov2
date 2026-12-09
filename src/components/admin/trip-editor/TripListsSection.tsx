import EditorSection from '@/components/admin/trip-editor/EditorSection'
import StringListEditor from '@/components/admin/StringListEditor'
import type { DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'

export default function TripListsSection({ draft, onChange, errors }: DraftSectionProps) {
  return (
    <EditorSection
      id="lists"
      title="Inclusions and notes"
      description="Empty lists are left out of the public page."
    >
      <StringListEditor
        name="inclusions"
        label="What’s included"
        noun="inclusion"
        items={draft.inclusions}
        onChange={(inclusions) => onChange({ inclusions })}
        errors={errors}
      />
      <StringListEditor
        name="exclusions"
        label="Not included"
        noun="exclusion"
        items={draft.exclusions}
        onChange={(exclusions) => onChange({ exclusions })}
        errors={errors}
      />
      <StringListEditor
        name="thingsToCarry"
        label="Things to carry"
        noun="item"
        items={draft.thingsToCarry}
        onChange={(thingsToCarry) => onChange({ thingsToCarry })}
        errors={errors}
      />
      <StringListEditor
        name="safetyNotes"
        label="Safety and fitness notes"
        noun="note"
        items={draft.safetyNotes}
        onChange={(safetyNotes) => onChange({ safetyNotes })}
        errors={errors}
        multiline
      />
    </EditorSection>
  )
}
