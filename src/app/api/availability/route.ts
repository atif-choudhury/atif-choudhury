import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { startOfDay, endOfDay, parseISO, isWeekend } from 'date-fns'

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 30
const RATE_WINDOW_MS = 60 * 1000

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return true
  }
  if (entry.count >= RATE_LIMIT) return false
  entry.count++
  return true
}

const SLOT_DURATION_MINUTES = 30
const BUSINESS_START_HOUR = 9
const BUSINESS_END_HOUR = 17

function generateSlots(date: Date): string[] {
  const slots: string[] = []
  for (let h = BUSINESS_START_HOUR; h < BUSINESS_END_HOUR; h++) {
    for (let m = 0; m < 60; m += SLOT_DURATION_MINUTES) {
      slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
    }
  }
  return slots
}

// Shared auth helper — used by both availability and booking routes
export function getCalendarAuth() {
  return new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    // Request both read and write scopes so the same credentials
    // can check availability AND create booking events
    scopes: [
      'https://www.googleapis.com/auth/calendar.readonly',
      'https://www.googleapis.com/auth/calendar.events',
    ],
  })
}

export async function GET(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { searchParams } = new URL(request.url)
  const dateParam = searchParams.get('date')

  if (!dateParam || !/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    return NextResponse.json({ error: 'Invalid date parameter' }, { status: 400 })
  }

  const requestedDate = parseISO(dateParam)

  if (requestedDate < startOfDay(new Date())) {
    return NextResponse.json({ error: 'Date is in the past' }, { status: 400 })
  }
  if (isWeekend(requestedDate)) {
    return NextResponse.json({ slots: [], message: 'No availability on weekends' })
  }

  try {
    const auth = getCalendarAuth()
    const calendar = google.calendar({ version: 'v3', auth })

    const freeBusyResponse = await calendar.freebusy.query({
      requestBody: {
        timeMin: startOfDay(requestedDate).toISOString(),
        timeMax: endOfDay(requestedDate).toISOString(),
        timeZone: 'Europe/London',
        items: [{ id: process.env.GOOGLE_CALENDAR_ID || 'primary' }],
      },
    })

    const busySlots =
      freeBusyResponse.data.calendars?.[process.env.GOOGLE_CALENDAR_ID || 'primary']?.busy ?? []

    const availableSlots = generateSlots(requestedDate).filter((timeStr) => {
      const [h, m] = timeStr.split(':').map(Number)
      const slotStart = new Date(requestedDate)
      slotStart.setHours(h, m, 0, 0)
      const slotEnd = new Date(slotStart)
      slotEnd.setMinutes(slotEnd.getMinutes() + SLOT_DURATION_MINUTES)

      return !busySlots.some((busy) => {
        if (!busy.start || !busy.end) return false
        const busyStart = new Date(busy.start)
        const busyEnd = new Date(busy.end)
        return slotStart < busyEnd && slotEnd > busyStart
      })
    })

    return NextResponse.json(
      { date: dateParam, timezone: 'Europe/London', slots: availableSlots },
      { headers: { 'Cache-Control': 'private, max-age=60' } }
    )
  } catch (error) {
    console.error('Calendar API error:', error)
    return NextResponse.json(
      { error: 'Unable to fetch availability. Please try again or email directly.' },
      { status: 500 }
    )
  }
}
