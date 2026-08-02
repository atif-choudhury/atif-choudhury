import { google } from 'googleapis'

/**
 * Returns an authenticated Google Calendar JWT client with both
 * read (calendar.readonly) and write (calendar.events) scopes.
 * Used by both the availability and booking API routes.
 *
 * Handles multiple formats of GOOGLE_PRIVATE_KEY:
 * - JSON-escaped (\\n literal in the string)
 * - Vercel multi-line (actual newlines)
 * - Base64 encoded (as a fallback)
 */
export function getCalendarAuth() {
  let privateKey = process.env.GOOGLE_PRIVATE_KEY || ''

  // Handle JSON-escaped newlines (most common from Vercel env vars)
  if (privateKey.includes('\\n')) {
    privateKey = privateKey.replace(/\\n/g, '\n')
  }

  // Handle double-escaped (\\\\n)
  if (privateKey.includes('\\\\n')) {
    privateKey = privateKey.replace(/\\\\n/g, '\n')
  }

  // Handle base64-encoded key
  if (privateKey && !privateKey.includes('-----BEGIN')) {
    try {
      privateKey = Buffer.from(privateKey, 'base64').toString('utf-8')
    } catch {
      // Not base64, use as-is
    }
  }

  if (!privateKey || !privateKey.includes('-----BEGIN')) {
    console.error('GOOGLE_PRIVATE_KEY is missing or malformed. First 50 chars:', privateKey?.substring(0, 50))
  }

  return new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: privateKey,
    scopes: [
      'https://www.googleapis.com/auth/calendar.readonly',
      'https://www.googleapis.com/auth/calendar.events',
    ],
  })
}
