/**
 * Google Calendar integration for atifchoudhury.com
 *
 * Uses the same proven approach as callingallminds.com/book-demo:
 * - Service account with Domain-Wide Delegation
 * - Manual JWT construction → OAuth2 token exchange
 * - Raw fetch() calls to the Google Calendar REST API
 * - Proper London timezone → UTC conversion
 *
 * Required environment variables:
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL — service account client_email
 *   GOOGLE_PRIVATE_KEY           — service account private_key (PEM)
 *   GOOGLE_CALENDAR_ID           — atif@callingallminds.com (or calendar ID)
 */

import crypto from 'crypto'

/* ── Config ── */

const SLOT_DURATION_MIN = 15
const DAY_START_H = 9
const DAY_END_H = 17

/* ── Timezone helpers ── */

function getTimeZoneOffsetMs(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const values = Object.fromEntries(parts.map(part => [part.type, part.value]))
  const asUtc = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second)
  )
  return asUtc - date.getTime()
}

export function londonLocalToUtcIso(date: string, time: string): string {
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0))
  const offsetMs = getTimeZoneOffsetMs('Europe/London', utcGuess)
  return new Date(utcGuess.getTime() - offsetMs).toISOString()
}

export function addMinutes(time: string, mins: number): string {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + mins
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function generateSlots(): string[] {
  const slots: string[] = []
  for (let h = DAY_START_H; h < DAY_END_H; h++) {
    for (let m = 0; m < 60; m += SLOT_DURATION_MIN) {
      slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
    }
  }
  return slots
}

export function isWeekendDate(dateStr: string): boolean {
  const d = new Date(`${dateStr}T12:00:00Z`)
  const day = d.getUTCDay()
  return day === 0 || day === 6
}

export function getTodayLondon(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date())
}

export { SLOT_DURATION_MIN, DAY_START_H, DAY_END_H }

/* ── JWT / OAuth ── */

function normalisePrivateKey(key: string): string {
  return key.replace(/\\n/g, '\n')
}

function base64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
}

const tokenCache = new Map<string, { token: string; expiresAt: number }>()

async function getAccessToken(delegatedUser: string): Promise<string> {
  const cacheKey = `sa:${delegatedUser}`
  const cached = tokenCache.get(cacheKey)
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const privateKey = process.env.GOOGLE_PRIVATE_KEY

  if (!clientEmail || !privateKey) {
    throw new Error('Google Calendar service account credentials not configured')
  }

  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'RS256', typ: 'JWT' }
  const claim = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/calendar',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
    sub: delegatedUser, // Domain-Wide Delegation: impersonate this user
  }

  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claim))}`
  const signer = crypto.createSign('RSA-SHA256')
  signer.update(unsigned)
  signer.end()
  const signature = signer.sign(normalisePrivateKey(privateKey))
  const assertion = `${unsigned}.${base64url(signature)}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Google Calendar token error ${res.status}: ${err}`)
  }

  const data = await res.json()
  tokenCache.set(cacheKey, {
    token: data.access_token,
    expiresAt: Date.now() + Math.max(0, (data.expires_in || 3600) - 60) * 1000,
  })
  return data.access_token
}

/* ── Calendar API calls ── */

type BusyPeriod = { s: number; e: number }

export async function getFreeBusy(
  calendarId: string,
  startIso: string,
  endIso: string
): Promise<BusyPeriod[]> {
  const token = await getAccessToken(calendarId)

  const res = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      timeMin: startIso,
      timeMax: endIso,
      timeZone: 'Europe/London',
      items: [{ id: calendarId }],
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Google Calendar freeBusy error ${res.status}: ${err}`)
  }

  const data = await res.json()
  const calendar = data.calendars?.[calendarId] || data.calendars?.[calendarId.toLowerCase()]
  const busyItems = (calendar?.busy || []) as Array<{ start: string; end: string }>
  return busyItems.map(item => ({
    s: new Date(item.start).getTime(),
    e: new Date(item.end).getTime(),
  }))
}

export type CalendarEventResult = {
  success: boolean
  eventId?: string
  meetLink?: string
  error?: string
}

export async function createCalendarEvent(opts: {
  calendarId: string
  attendeeEmail: string
  attendeeName: string
  organisation: string
  enquiryType: string
  date: string
  time: string
  message: string
}): Promise<CalendarEventResult> {
  try {
    const token = await getAccessToken(opts.calendarId)
    const endTime = addMinutes(opts.time, SLOT_DURATION_MIN)
    const startDateTime = `${opts.date}T${opts.time}:00`
    const endDateTime = `${opts.date}T${endTime}:00`
    const requestId = `atif-booking-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`

    const eventBody = {
      summary: `Booking: ${opts.attendeeName}${opts.organisation ? ` — ${opts.organisation}` : ''} (${opts.enquiryType})`,
      description: [
        `Enquiry type: ${opts.enquiryType}`,
        `Attendee: ${opts.attendeeName}`,
        `Email: ${opts.attendeeEmail}`,
        opts.organisation ? `Organisation: ${opts.organisation}` : '',
        '',
        'Message:',
        opts.message,
        '',
        'Booked via atifchoudhury.com',
      ].filter(Boolean).join('\n'),
      start: { dateTime: startDateTime, timeZone: 'Europe/London' },
      end: { dateTime: endDateTime, timeZone: 'Europe/London' },
      attendees: [
        { email: opts.attendeeEmail, displayName: opts.attendeeName },
      ],
      guestsCanModify: false,
      guestsCanInviteOthers: false,
      guestsCanSeeOtherGuests: true,
      reminders: {
        useDefault: false,
        overrides: [{ method: 'popup', minutes: 30 }],
      },
      conferenceData: {
        createRequest: {
          requestId,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    }

    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(opts.calendarId)}/events?conferenceDataVersion=1&sendUpdates=all`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventBody),
      }
    )

    if (!res.ok) {
      const err = await res.text()
      console.error(`[Booking Calendar] Event creation failed:`, err)
      return { success: false, error: `Google Calendar API ${res.status}: ${err}` }
    }

    const event = await res.json() as {
      id?: string
      hangoutLink?: string
      conferenceData?: { entryPoints?: Array<{ entryPointType?: string; uri?: string }> }
    }

    const meetLink = event.hangoutLink ||
      event.conferenceData?.entryPoints?.find(ep => ep.entryPointType === 'video')?.uri

    console.log(`[Booking Calendar] Event created: ${event.id}`)
    return { success: true, eventId: event.id, meetLink }
  } catch (err) {
    console.error('[Booking Calendar] Error:', err)
    return { success: false, error: err instanceof Error ? err.message : 'Unknown error' }
  }
}
