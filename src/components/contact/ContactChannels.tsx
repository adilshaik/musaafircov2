import { Mail, MessageCircle, Phone } from 'lucide-react'
import Stagger from '@/components/motion/Stagger'
import ContactChannelCard from '@/components/contact/ContactChannelCard'
import InstagramMark from '@/components/contact/InstagramMark'
import { company } from '@/data/company'

const WHATSAPP_URL = `https://wa.me/${company.phone.replace(/\D/g, '')}`
const INSTAGRAM_URL = 'https://www.instagram.com/musaafirco._'
const ICON_SIZE = 24

export default function ContactChannels() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ContactChannelCard
        href={`tel:${company.phone.replace(/\s/g, '')}`}
        label="Call us"
        detail={company.phone}
        icon={<Phone size={ICON_SIZE} aria-hidden="true" />}
        iconClassName="bg-forest text-sand"
      />
      <ContactChannelCard
        href={WHATSAPP_URL}
        label="WhatsApp"
        detail="Fastest response, usually under 2 hrs"
        icon={<MessageCircle size={ICON_SIZE} aria-hidden="true" />}
        iconClassName="bg-green-100 text-green-700"
        external
      />
      <ContactChannelCard
        href={`mailto:${company.email}`}
        label="Email"
        detail={company.email}
        icon={<Mail size={ICON_SIZE} aria-hidden="true" />}
        iconClassName="bg-sunset/10 text-sunset-dark"
      />
      <ContactChannelCard
        href={INSTAGRAM_URL}
        label="Instagram"
        detail="@musaafirco._"
        icon={<InstagramMark />}
        iconClassName="bg-purple-100 text-purple-700"
        external
      />
    </Stagger>
  )
}
