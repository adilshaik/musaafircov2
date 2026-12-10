import type { FounderProfile } from '@/types/founder'

export const MAX_LIKES = 12
export const MAX_GALLERY = 24
export const DRIVE_HINT = 'Paste a Google Drive link (share the file as Anyone with the link) or any image URL'

export interface GalleryDraft {
  url: string
  caption: string
}

export interface FounderDraft {
  name: string
  title: string
  bio: string
  likes: string[]
  photoUrl: string
  gallery: GalleryDraft[]
}

export function draftFromProfile(profile: FounderProfile): FounderDraft {
  return {
    name: profile.name,
    title: profile.title,
    bio: profile.bio,
    likes: profile.likes,
    photoUrl: profile.photoUrl,
    gallery: profile.gallery.map(({ url, caption }) => ({ url, caption })),
  }
}

/** Size limits checked before the round trip; the server remains the authority on every other rule. */
export function limitErrors(draft: FounderDraft): Record<string, string[]> {
  const errors: Record<string, string[]> = {}
  if (draft.likes.length > MAX_LIKES) errors.likes = [`Add at most ${MAX_LIKES} items.`]
  if (draft.gallery.length > MAX_GALLERY) errors.gallery = [`Add at most ${MAX_GALLERY} photos.`]
  return errors
}
