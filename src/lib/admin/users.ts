import 'server-only'
import { z } from 'zod'
import { sql } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { isUserRole, UserRole } from '@/types/roles'

export const USERS_PAGE_SIZE = 20

export interface AdminUser {
  id: string
  name: string
  email: string
  image: string | null
  role: UserRole
  authMethods: { hasPassword: boolean; hasGoogle: boolean }
  /** ISO 8601 */
  createdAt: string
  bookingsCount: number
}

export interface AdminUserPage {
  users: AdminUser[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

interface AdminUserRow {
  id: string
  name: string
  email: string
  image: string | null
  role: string
  has_password: boolean
  has_google: boolean
  created_at: string | Date
  bookings_count: number | string
}

function toAdminUser(row: AdminUserRow): AdminUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    image: row.image,
    role: isUserRole(row.role) ? row.role : UserRole.User,
    authMethods: { hasPassword: row.has_password, hasGoogle: row.has_google },
    createdAt: new Date(row.created_at).toISOString(),
    bookingsCount: Number(row.bookings_count),
  }
}

/** Escapes LIKE wildcards so user input is matched literally. */
export function toLikePattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`
}

export function clampPage(page: number, totalPages: number): number {
  const requested = Number.isFinite(page) ? Math.floor(page) : 1
  return Math.min(Math.max(requested, 1), Math.max(totalPages, 1))
}

export async function listUsersForAdmin({
  page,
  pageSize = USERS_PAGE_SIZE,
  query,
}: {
  page: number
  pageSize?: number
  query?: string
}): Promise<AdminUserPage> {
  await requireAdmin()
  const size = Math.min(Math.max(Math.floor(pageSize) || USERS_PAGE_SIZE, 1), 100)
  const trimmed = query?.trim().slice(0, 100) ?? ''
  const pattern = trimmed ? toLikePattern(trimmed) : null

  const countRows = (await sql`
    SELECT count(*)::int AS total FROM users u
    WHERE ${pattern}::text IS NULL OR u.name ILIKE ${pattern}::text OR u.email ILIKE ${pattern}::text
  `) as { total: number }[]
  const total = Number(countRows[0]?.total ?? 0)
  const totalPages = Math.max(Math.ceil(total / size), 1)
  const current = clampPage(page, totalPages)

  const rows = (await sql`
    SELECT u.id, u.name, u.email, u.image, u.role,
      (u.password_hash IS NOT NULL) AS has_password,
      (u.google_id IS NOT NULL) AS has_google,
      u.created_at,
      (SELECT count(*) FROM bookings b WHERE b.user_id = u.id)::int AS bookings_count
    FROM users u
    WHERE ${pattern}::text IS NULL OR u.name ILIKE ${pattern}::text OR u.email ILIKE ${pattern}::text
    ORDER BY u.created_at DESC, u.id
    LIMIT ${size}::int OFFSET ${(current - 1) * size}::int
  `) as AdminUserRow[]
  return { users: rows.map(toAdminUser), total, page: current, pageSize: size, totalPages }
}

export async function getUserForAdmin(id: string): Promise<AdminUser | null> {
  await requireAdmin()
  if (!z.uuid().safeParse(id).success) return null
  const rows = (await sql`
    SELECT u.id, u.name, u.email, u.image, u.role,
      (u.password_hash IS NOT NULL) AS has_password,
      (u.google_id IS NOT NULL) AS has_google,
      u.created_at,
      (SELECT count(*) FROM bookings b WHERE b.user_id = u.id)::int AS bookings_count
    FROM users u WHERE u.id = ${id}::uuid
  `) as AdminUserRow[]
  return rows[0] ? toAdminUser(rows[0]) : null
}
