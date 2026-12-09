import SafeImage from '@/components/ui/SafeImage'

interface ImagePreviewProps {
  src: string
  alt: string
}

export default function ImagePreview({ src, alt }: ImagePreviewProps) {
  return (
    <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-2xl bg-sand-dark">
      <SafeImage src={src.trim()} alt={alt} sizes="320px" />
    </div>
  )
}
