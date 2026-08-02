import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { getCalendarAuth } from '@/lib/google-calendar'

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

const SLOT_DURATION_MINUTES = 15
const BUSINESS_START_HOUR = 9
const BUSINESS_END_HOUR = 17

function generateSlots(): string[] {
  const slots: string[] = []
  for (let h = BUSINESS_START_HOUR; h < BUSINESS_END_HOUR; h++) {
    for (let m = 0; m < 60; m += SLOT_DURATION_MINUTES) {
      slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
    }
  }
  return slots
}

// Convert a time string like "09:00" on a given date to a UTC ISO string
// accounting for London timezone (BST = UTC+1 in summer, GMT = UTC+0 in winter)
function londonTimeToUTC(dateStr: string, timeStr: string): Date {
  // Create a date in London timezone by using the Intl API to determine the offset
  const londonDate = new Date(`${dateStr}T${timeStr}:00`)
  
  // Get the UTC offset for London on this specific date
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false,
  })
  
  // Find the offset by comparing a known UTC time with its London representation
  const testDate = new Date(`${dateStr}T12:00:00Z`)
  const parts = formatter.formatToParts(testDate)
  const londonHour = parseInt(parts.find(p => p.type === 'hour')?.value || '12')
  const offsetHours = londonHour - 12 // positive means London is ahead of UTC
  
  // Now convert: if London is UTC+1 (BST), then 09:00 London = 08:00 UTC
  const [h, m] = timeStr.split(':').map(Number)
  const utcDate = new Date(`${dateStr}T${String(h - offsetHours).padStart(2, '0')}:${String(m).padStart(2, '0')}:00Z`)
  return utcDate
}

function isWeekendDate(dateStr: string): boolean {
  const d = new Date(`${dateStr}T12:00:00Z`)
  const day = d.getUTCDay()
  return day === 0 || day === 6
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

  // Check if date is in the past (compare in London timezone)
  const now = new Date()
  const todayLondon = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(now)
  if (dateParam < todayLondon) {
    return NextResponse.json({ error: 'Date is in the past' }, { status: 400 })
  }

  if (isWeekendDate(dateParam)) {
    return NextResponse.json({ slots: [], message: 'No availability on weekends' })
  }

  try {
    const auth = getCalendarAuth()
    const calendar = google.calendar({ version: 'v3', auth })

    // Query free/busy for the full business day in London timezone
    // Use explicit London times converted to UTC for the API query
    const dayStartUTC = londonTimeToUTC(dateParam, `${String(BUSINESS_START_HOUR).padStart(2, '0')}:00`)
    const dayEndUTC = londonTimeToUTC(dateParam, `${String(BUSINESS_END_HOUR).padStart(2, '0')}:00`)

    const freeBusyResponse = await calendar.freebusy.query({
      requestBody: {
        timeMin: dayStartUTC.toISOString(),
        timeMax: dayEndUTC.toISOString(),
        timeZone: 'Europe/London',
        items: [{ id: process.env.GOOGLE_CALENDAR_ID || 'primary' }],
      },
    })

    const busySlots =
      freeBusyResponse.data.calendars?.[process.env.GOOGLE_CALENDAR_ID || 'primary']?.busy ?? []

    // Filter out busy slots — compare everything in UTC
    const availableSlots = generateSlots().filter((timeStr) => {
      const slotStartUTC = londonTimeToUTC(dateParam, timeStr)
      const slotEndUTC = new Date(slotStartUTC.getTime() + SLOT_DURATION_MINUTES * 60 * 1000)

      return !busySlots.some((busy) => {
        if (!busy.start || !busy.end) return false
        const busyStart = new Date(busy.start)
        const busyEnd = new Date(busy.end)
        return slotStartUTC < busyEnd && slotEndUTC > busyStart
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
