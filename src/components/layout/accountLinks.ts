import { UserRole } from '@/types/roles'

export interface AccountLink {
  href: string
  label: string
}

const USER_LINKS: AccountLink[] = [
  { href: '/bookings', label: 'My bookings' },
  { href: '/account/travellers', label: 'Saved travellers' },
]

const ADMIN_LINKS: AccountLink[] = [
  { href: '/admin', label: 'Admin' },
  { href: '/admin/users', label: 'Users' },
]

export function getAccountLinks(role?: UserRole): AccountLink[] {
  return role === UserRole.Admin ? [...USER_LINKS, ...ADMIN_LINKS] : USER_LINKS
}
