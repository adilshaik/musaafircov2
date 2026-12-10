import 'server-only'
import { sql } from '@/lib/db'
import type { FounderProfile } from '@/types/founder'

interface FounderRow {
  name: string
  title: string
  bio: string
  likes: string[]
  photo_url: string
  gallery: { url: string; caption: string }[]
  updated_at: string | Date
}

/** Draft content used only when the founder_profile row is missing. */
export const DEFAULT_FOUNDER: FounderProfile = {
  name: 'Mr. Singh',
  title: 'Founder & Trip Lead',
  bio: 'I started MusaafirCo because I wanted trips that felt the way travel should. Small groups, honest planning and no rush. Every trip is planned with the same care I would want for my own friends and family.\n\nSafety and comfort come first, and we keep our costs honest so more people can get out and see the country. I am usually on the road with the group, so come and say hello.',
  likes: [
    'Sunrise on a quiet trail',
    'Chai at a roadside dhaba',
    'Small groups and long conversations',
    'Mountains in the shoulder season',
    'Taking photographs on the road',
  ],
  photoUrl: '',
  gallery: [],
  updatedAt: new Date(0).toISOString(),
}

/** Public read. Query errors throw, a missing row returns the default draft. */
export async function getFounderProfile(): Promise<FounderProfile> {
  const rows = (await sql`
    SELECT name, title, bio, likes, photo_url, gallery, updated_at FROM founder_profile WHERE id = 1
  `) as FounderRow[]
  const row = rows[0]
  if (!row) return DEFAULT_FOUNDER
  return {
    name: row.name,
    title: row.title,
    bio: row.bio,
    likes: row.likes,
    photoUrl: row.photo_url,
    gallery: row.gallery,
    updatedAt: new Date(row.updated_at).toISOString(),
  }
}
