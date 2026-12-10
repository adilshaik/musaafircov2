import { Plus } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import RowControls from '@/components/admin/RowControls'
import ImagePreview from '@/components/admin/trip-editor/ImagePreview'
import { errorOf, listErrorOf, type FieldErrors } from '@/components/admin/fieldErrors'
import { moveItem, removeAt, updateAt } from '@/components/admin/listOps'
import { DRIVE_HINT, MAX_GALLERY, type GalleryDraft } from '@/components/admin/founder/founderDraft'

interface FounderGalleryEditorProps {
  photos: GalleryDraft[]
  onChange: (photos: GalleryDraft[]) => void
  errors: FieldErrors
}

export default function FounderGalleryEditor({ photos, onChange, errors }: FounderGalleryEditorProps) {
  const listError = listErrorOf(errors, 'gallery')
  const full = photos.length >= MAX_GALLERY

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-forest">Trip photos</legend>
      <p className="text-sm text-stone">
        {DRIVE_HINT}. Up to {MAX_GALLERY} photos, shown in this order.
      </p>
      {photos.length === 0 && <p className="text-sm text-stone">Nothing added yet.</p>}
      <ul className="space-y-4">
        {photos.map((photo, index) => (
          <li key={index} className="space-y-3 rounded-2xl bg-sand p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1 space-y-3">
                <Input
                  label={`Photo ${index + 1} URL`}
                  id={`gallery.${index}.url`}
                  value={photo.url}
                  placeholder="https://…"
                  onChange={(event) => onChange(updateAt(photos, index, { ...photo, url: event.target.value }))}
                  error={errorOf(errors, `gallery.${index}.url`)}
                />
                <Input
                  label="Caption"
                  id={`gallery.${index}.caption`}
                  value={photo.caption}
                  onChange={(event) => onChange(updateAt(photos, index, { ...photo, caption: event.target.value }))}
                  error={errorOf(errors, `gallery.${index}.caption`)}
                />
              </div>
              <RowControls
                noun="photo"
                index={index}
                count={photos.length}
                onMove={(offset) => onChange(moveItem(photos, index, offset))}
                onRemove={() => onChange(removeAt(photos, index))}
              />
            </div>
            {photo.url.trim() && <ImagePreview src={photo.url} alt={photo.caption || `Trip photo ${index + 1}`} />}
          </li>
        ))}
      </ul>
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
        disabled={full}
        leadingIcon={<Plus size={16} aria-hidden="true" />}
        onClick={() => onChange([...photos, { url: '', caption: '' }])}
      >
        {full ? `Limit of ${MAX_GALLERY} reached` : 'Add photo'}
      </Button>
    </fieldset>
  )
}
