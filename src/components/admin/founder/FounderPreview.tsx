import SafeImage from '@/components/ui/SafeImage'
import SectionCard from '@/components/admin/SectionCard'
import type { FounderDraft } from '@/components/admin/founder/founderDraft'

interface FounderPreviewProps {
  draft: FounderDraft
}

const PREVIEW_PHOTOS = 6

// Compact approximation of the public founder block, updated as the form changes
export default function FounderPreview({ draft }: FounderPreviewProps) {
  const paragraphs = draft.bio.split(/\n\s*\n/).filter((p) => p.trim())
  const likes = draft.likes.filter((like) => like.trim())
  const photos = draft.gallery.filter((photo) => photo.url.trim())

  return (
    <SectionCard className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset-dark">Live preview</p>
      <div className="flex items-center gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-sand-dark">
          <SafeImage src={draft.photoUrl} alt="Founder portrait preview" sizes="80px" />
        </div>
        <div className="min-w-0">
          <p className="break-words font-display text-xl font-bold text-forest">{draft.name || 'Name'}</p>
          <p className="break-words text-sm text-stone">{draft.title || 'Title'}</p>
        </div>
      </div>
      {paragraphs.length > 0 && (
        <div className="space-y-2 text-sm text-stone">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line break-words">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {likes.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {likes.map((like, index) => (
            <li key={index} className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-forest">
              {like}
            </li>
          ))}
        </ul>
      )}
      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-2">
          {photos.slice(0, PREVIEW_PHOTOS).map((photo, index) => (
            <li key={index} className="relative aspect-square overflow-hidden rounded-xl bg-sand-dark">
              <SafeImage src={photo.url} alt={photo.caption || `Trip photo ${index + 1}`} sizes="96px" />
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  )
}
