import { UserRole } from '@/types/roles'

export interface AccountLink {
  href: string
  label: string
}

const USER_LINKS: AccountLink[] = [
  { href: '/bookings', label: 'My bookings' },
  { href: '/account/travellers', label: 'Saved travellers' },
]

const ADMIN_NAV_LINKS: AccountLink[] = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/users', label: 'Users' },
]

const ADMIN_MENU_LINKS: AccountLink[] = [
  ...ADMIN_NAV_LINKS,
  { href: '/admin/trips', label: 'Trips' },
  { href: '/admin/terms', label: 'Terms templates' },
]

export function getAdminNavLinks(role?: UserRole): AccountLink[] {
  return role === UserRole.Admin ? ADMIN_NAV_LINKS : []
}

export function getAccountLinks(role?: UserRole): AccountLink[] {
  return role === UserRole.Admin ? [...ADMIN_MENU_LINKS, ...USER_LINKS] : USER_LINKS
}
