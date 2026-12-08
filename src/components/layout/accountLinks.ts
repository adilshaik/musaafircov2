import { UserRole } from '@/types/roles'

export interface AccountLink {
  href: string
  label: string
}

const USER_LINKS: AccountLink[] = [
  { href: '/bookings', label: 'My bookings' },
  { href: '/account/travellers', label: 'Saved travellers' },
]

const ADMIN_LINK: AccountLink = { href: '/admin', label: 'Admin' }

export function getAccountLinks(role?: UserRole): AccountLink[] {
  return role === UserRole.Admin ? [...USER_LINKS, ADMIN_LINK] : USER_LINKS
}
