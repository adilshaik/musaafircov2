export interface FounderGalleryItem {
  url: string
  caption: string
}

export interface FounderProfile {
  name: string
  title: string
  bio: string
  likes: string[]
  photoUrl: string
  gallery: FounderGalleryItem[]
  updatedAt: string
}
