/** Single source of truth for account roles. Never compare against role string literals elsewhere. */
export const UserRole = {
  User: 'user',
  /** Set manually in the database, never by app code. */
  Admin: 'admin',
} as const

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

const ROLES: readonly string[] = Object.values(UserRole)

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && ROLES.includes(value)
}

export function hasRole(role: UserRole | undefined, ...allowed: UserRole[]): boolean {
  return role !== undefined && allowed.includes(role)
}
