const ID = '[A-Za-z0-9_-]{10,}'

const FILE_PATH = new RegExp(`^/file/(?:u/\\d+/)?d/(${ID})(?:/|$)`)
const DOCS_PATH = new RegExp(`/d/(${ID})(?:/|$)`)
const ID_PATHS = new Set(['/open', '/uc', '/thumbnail'])
const ID_PATTERN = new RegExp(`^${ID}$`)

function parse(src: string): URL | null {
  try {
    const url = new URL(src.trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch {
    return null
  }
}

const DRIVE_HOSTS = new Set([
  'drive.google.com',
  'docs.google.com',
  'drive.usercontent.google.com',
])

/** True for any Google Drive or Docs link. */
export function isDriveUrl(src: string): boolean {
  const url = parse(src)
  return url !== null && DRIVE_HOSTS.has(url.hostname)
}

/** True for a Drive folder link, which cannot be shown as an image. */
export function isDriveFolderUrl(src: string): boolean {
  const url = parse(src)
  if (url === null || url.hostname !== 'drive.google.com') return false
  return (
    /^\/drive\/(?:u\/\d+\/)?folders\//.test(url.pathname) ||
    url.pathname === '/folderview'
  )
}

function queryId(url: URL): string | null {
  const id = url.searchParams.get('id')
  return id && ID_PATTERN.test(id) ? id : null
}

function driveFileId(url: URL): string | null {
  if (url.hostname === 'drive.google.com') {
    const match = FILE_PATH.exec(url.pathname)
    if (match) return match[1]
    if (ID_PATHS.has(url.pathname)) return queryId(url)
  }
  if (url.hostname === 'drive.usercontent.google.com' && url.pathname === '/download') {
    return queryId(url)
  }
  if (url.hostname === 'docs.google.com') {
    if (url.pathname === '/uc') return queryId(url)
    return DOCS_PATH.exec(url.pathname)?.[1] ?? null
  }
  return null
}

/** Turns a Google Drive share link into a directly loadable image URL. Other input is returned trimmed. */
export function normalizeImageUrl(src: string): string {
  const trimmed = src.trim()
  const url = parse(trimmed)
  const id = url ? driveFileId(url) : null
  return id ? `https://lh3.googleusercontent.com/d/${id}` : trimmed
}
