import Input from '@/components/ui/Input'
import EditorSection from '@/components/admin/trip-editor/EditorSection'
import ImagePreview from '@/components/admin/trip-editor/ImagePreview'
import StringListEditor from '@/components/admin/StringListEditor'
import { errorOf } from '@/components/admin/fieldErrors'
import type { DraftSectionProps } from '@/components/admin/trip-editor/tripDraft'

const DRIVE_HINT = 'You can paste a Google Drive link. Share the file as "Anyone with the link" first.'

export default function TripMediaSection({ draft, onChange, errors }: DraftSectionProps) {
  return (
    <EditorSection
      id="media"
      title="Media"
      description="Use a full https:// link or a path under /public such as /images/trip.jpg."
    >
      <div className="space-y-3">
        <Input
          label="Hero image"
          id="heroImage"
          value={draft.heroImage}
          placeholder="https://…"
          onChange={(event) => onChange({ heroImage: event.target.value })}
          error={errorOf(errors, 'heroImage')}
        />
        <p className="text-xs text-stone">{DRIVE_HINT}</p>
        <ImagePreview src={draft.heroImage} alt="Hero image preview" />
      </div>
      <StringListEditor
        name="gallery"
        label="Gallery"
        noun="photo"
        items={draft.gallery}
        hint={DRIVE_HINT}
        onChange={(gallery) => onChange({ gallery })}
        errors={errors}
        placeholder="https://…"
        renderExtra={(src) => (src.trim() ? <ImagePreview src={src} alt="Gallery photo preview" /> : null)}
      />
    </EditorSection>
  )
}
