import type { Testimonial } from '@/types/testimonial'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import StoryCard from '@/components/stories/StoryCard'

interface StoriesGridProps {
  stories: Testimonial[]
}

// Column-flow masonry: one column on phones, two from md, three from lg
export default function StoriesGrid({ stories }: StoriesGridProps) {
  return (
    <Stagger stagger={0.07} className="gap-6 md:columns-2 lg:columns-3 lg:gap-8">
      {stories.map((story, i) => (
        <StaggerItem key={story.id} className="mb-6 break-inside-avoid lg:mb-8">
          <StoryCard story={story} index={i} priority={i < 3} />
        </StaggerItem>
      ))}
    </Stagger>
  )
}
