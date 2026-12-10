import Container from '@/components/layout/Container'
import Reveal from '@/components/motion/Reveal'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import SectionHeading from '@/components/home/SectionHeading'
import SectionLabel from '@/components/shared/SectionLabel'
import FounderGallery from '@/components/about/FounderGallery'
import FounderLikes from '@/components/about/FounderLikes'
import FounderPortrait from '@/components/about/FounderPortrait'
import type { FounderProfile } from '@/types/founder'

interface FounderSectionProps {
  profile: FounderProfile
}

function toParagraphs(bio: string): string[] {
  return bio
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

// "Meet the founder" block plus the on-the-trail photo gallery
export default function FounderSection({ profile }: FounderSectionProps) {
  const paragraphs = toParagraphs(profile.bio)

  return (
    <>
      <section className="bg-sand py-section">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
            <Reveal variant="mask" duration={1.1} className="mx-auto w-full max-w-md lg:col-span-2 lg:max-w-none">
              <FounderPortrait name={profile.name} photoUrl={profile.photoUrl} />
            </Reveal>

            <div className="lg:col-span-3">
              <SectionHeading label="Meet the founder" title={profile.name} description={profile.title} spacing="tight" />
              {paragraphs.length > 0 && (
                <Stagger className="space-y-4 text-base leading-relaxed text-stone sm:text-lg">
                  {paragraphs.map((paragraph, i) => (
                    <StaggerItem key={`${i}-${paragraph.slice(0, 24)}`}>
                      <p>{paragraph}</p>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}

              {profile.likes.length > 0 && (
                <div className="mt-10">
                  <SectionLabel>What he loves</SectionLabel>
                  <FounderLikes likes={profile.likes} />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {profile.gallery.length > 0 && (
        <section className="bg-sand-dark py-section">
          <Container>
            <SectionHeading label="On the trail" title={`On the trail with ${profile.name}`} />
            <FounderGallery photos={profile.gallery} title={profile.name} />
          </Container>
        </section>
      )}
    </>
  )
}
