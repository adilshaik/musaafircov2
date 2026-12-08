import 'server-only'
import bcrypt from 'bcryptjs'
import { sql } from '@/lib/db'
import { isUserRole, UserRole } from '@/types/roles'

const BCRYPT_COST = 12

export interface UserRecord {
  id: string
  email: string
  name: string
  passwordHash: string | null
  image: string | null
  googleId: string | null
  role: UserRole
}

export type CreateUserResult =
  | { ok: true; user: UserRecord }
  | { ok: false; reason: 'email-taken'; existingHasPassword: boolean }

interface UserRow {
  id: string
  email: string
  name: string
  password_hash: string | null
  image: string | null
  google_id: string | null
  role: string
}

// The role column is the source of truth; unknown values count as a plain user.
function resolveRole(row: UserRow): UserRole {
  return isUserRole(row.role) ? row.role : UserRole.User
}

function toUser(row: UserRow): UserRecord {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    passwordHash: row.password_hash,
    image: row.image,
    googleId: row.google_id,
    role: resolveRole(row),
  }
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '23505'
  )
}

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const rows = (await sql`
    SELECT id, email, name, password_hash, image, google_id, role
    FROM users
    WHERE email = ${email.toLowerCase()}
    LIMIT 1
  `) as UserRow[]
  return rows[0] ? toUser(rows[0]) : null
}

export async function createCredentialsUser(input: {
  name: string
  email: string
  password: string
}): Promise<CreateUserResult> {
  const email = input.email.toLowerCase()
  const passwordHash = await bcrypt.hash(input.password, BCRYPT_COST)
  try {
    const rows = (await sql`
      INSERT INTO users (email, name, password_hash)
      VALUES (${email}, ${input.name}, ${passwordHash})
      RETURNING id, email, name, password_hash, image, google_id, role
    `) as UserRow[]
    return { ok: true, user: toUser(rows[0]) }
  } catch (error) {
    if (!isUniqueViolation(error)) throw error
    const existing = await getUserByEmail(email)
    return {
      ok: false,
      reason: 'email-taken',
      existingHasPassword: existing?.passwordHash != null,
    }
  }
}

// Linking Google to an existing email-only row clears its password hash: Google
// proved ownership of the address, so a password set by an unverified
// registrant must not stay valid. Returns null when the email is already linked
// to a different Google account. Callers must pass only Google-verified emails.
// The role is never set here: new rows default to user and existing roles stay.
export async function upsertGoogleUser(input: {
  googleId: string
  email: string
  name: string
  image?: string | null
}): Promise<UserRecord | null> {
  const email = input.email.toLowerCase()
  const rows = (await sql`
    INSERT INTO users (email, name, image, google_id)
    VALUES (${email}, ${input.name}, ${input.image ?? null}, ${input.googleId})
    ON CONFLICT (email) DO UPDATE SET
      password_hash = CASE
        WHEN users.google_id IS NULL THEN NULL
        ELSE users.password_hash
      END,
      google_id = COALESCE(users.google_id, EXCLUDED.google_id),
      image = COALESCE(users.image, EXCLUDED.image),
      name = COALESCE(NULLIF(users.name, ''), EXCLUDED.name)
    WHERE users.google_id IS NULL OR users.google_id = EXCLUDED.google_id
    RETURNING id, email, name, password_hash, image, google_id, role
  `) as UserRow[]
  return rows[0] ? toUser(rows[0]) : null
}

export async function getUserRole(id: string): Promise<UserRole | null> {
  const rows = (await sql`
    SELECT id, email, name, password_hash, image, google_id, role FROM users WHERE id = ${id}::uuid
  `) as UserRow[]
  return rows[0] ? resolveRole(rows[0]) : null
}
