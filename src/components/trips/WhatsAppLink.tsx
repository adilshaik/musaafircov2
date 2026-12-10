import { MessageCircle } from 'lucide-react'
import { company } from '@/data/company'
import { cn } from '@/lib/utils'

export const WHATSAPP_HREF = `https://wa.me/${company.phone.replace(/\D/g, '')}`

interface WhatsAppLinkProps {
  waitlist: boolean
  /** Round icon-only button for the mobile bar. */
  iconOnly?: boolean
}

export default function WhatsAppLink({ waitlist, iconOnly = false }: WhatsAppLinkProps) {
  const label = waitlist ? 'Join the waitlist on WhatsApp' : 'Ask on WhatsApp'

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? label : undefined}
      className={cn(
        'flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-green-600 font-semibold text-green-700 transition-[background-color,transform] duration-200 hover:bg-green-50 active:scale-95 focus-ring',
        iconOnly ? 'size-12 shrink-0' : 'w-full px-5 text-sm'
      )}
    >
      <MessageCircle size={iconOnly ? 22 : 18} aria-hidden="true" />
      {!iconOnly && label}
    </a>
  )
}
