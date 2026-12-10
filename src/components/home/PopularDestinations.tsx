import Container from '@/components/layout/Container'
import SectionHeading from '@/components/home/SectionHeading'
import ResponsiveRail from '@/components/home/ResponsiveRail'
import DestinationCard, { type Destination } from '@/components/home/DestinationCard'

const destinations: Destination[] = [
  {
    name: 'Himachal Pradesh',
    tagline: 'Peaks, valleys & pine',
    image: 'https://picsum.photos/seed/himachal/600/800',
    href: '/trips?region=Himachal+Pradesh',
  },
  {
    name: 'Uttarakhand',
    tagline: 'The Char Dham & beyond',
    image: 'https://picsum.photos/seed/uttarakhand/600/800',
    href: '/trips?region=Uttarakhand',
  },
  {
    name: 'Rajasthan',
    tagline: 'Desert, forts & colour',
    image: 'https://picsum.photos/seed/rajasthan/600/800',
    href: '/trips?region=Rajasthan',
  },
  {
    name: 'Goa',
    tagline: 'Beaches, history & spice',
    image: 'https://picsum.photos/seed/goa-dest/600/800',
    href: '/trips?region=Goa',
  },
  {
    name: 'Karnataka',
    tagline: 'Coffee hills & coastline',
    image: 'https://picsum.photos/seed/karnataka/600/800',
    href: '/trips?region=Karnataka',
  },
  {
    name: 'Ladakh & Spiti',
    tagline: 'The cold desert call',
    image: 'https://picsum.photos/seed/ladakh/600/800',
    href: '/trips?region=Ladakh',
  },
]

export default function PopularDestinations() {
  return (
    <section className="bg-sand py-section">
      <Container>
        <SectionHeading
          label="Destinations"
          title="Where do you want to go?"
          description="From snow passes to sunset beaches, pick a region and see what’s running."
        />
        <ResponsiveRail
          label="Popular destinations"
          columnsClassName="lg:grid-cols-3"
          itemClassName="w-[68%] sm:w-[40%]"
        >
          {destinations.map((destination, i) => (
            <DestinationCard key={destination.name} destination={destination} delay={(i % 3) * 0.08} />
          ))}
        </ResponsiveRail>
      </Container>
    </section>
  )
}
