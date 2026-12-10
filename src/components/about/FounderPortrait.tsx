import SafeImage from '@/components/ui/SafeImage'

interface FounderPortraitProps {
  name: string
  photoUrl: string
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

// Rounded portrait; falls back to an initials monogram when no photo has been set
export default function FounderPortrait({ name, photoUrl }: FounderPortraitProps) {
  return (
    <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl bg-forest shadow-lift">
      {photoUrl ? (
        <SafeImage
          src={photoUrl}
          alt={`Portrait of ${name}`}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 100vw"
          priority
        />
      ) : (
        <div
          role="img"
          aria-label={name}
          className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-forest-light to-forest"
        >
          <span aria-hidden="true" className="text-8xl font-bold tracking-wide text-sand/80">
            {initialsOf(name)}
          </span>
        </div>
      )}
    </div>
  )
}
