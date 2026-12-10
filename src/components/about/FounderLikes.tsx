import { Camera, Compass, Heart, Mountain, Sparkles, Sunrise, Tent, type LucideIcon } from 'lucide-react'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'

const icons: LucideIcon[] = [Mountain, Compass, Tent, Sunrise, Camera, Heart, Sparkles]

interface FounderLikesProps {
  likes: string[]
}

// Friendly chips for the things the founder loves; icons cycle for variety
export default function FounderLikes({ likes }: FounderLikesProps) {
  return (
    <Stagger as="ul" className="flex flex-wrap gap-3">
      {likes.map((like, i) => {
        const Icon = icons[i % icons.length]
        return (
          <StaggerItem key={`${i}-${like}`} as="li" variant="scale">
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest shadow-soft">
              <Icon size={18} aria-hidden="true" className="text-sunset" />
              {like}
            </span>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
