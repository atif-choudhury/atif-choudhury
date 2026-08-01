import { google } from 'googleapis'

/**
 * Returns an authenticated Google Calendar JWT client with both
 * read (calendar.readonly) and write (calendar.events) scopes.
 * Used by both the availability and booking API routes.
 */
export function getCalendarAuth() {
  return new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    scopes: [
      'https://www.googleapis.com/auth/calendar.readonly',
      'https://www.googleapis.com/auth/calendar.events',
    ],
  })
}
