import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { addDays, startOfDay, endOfDay, format, parseISO, isWeekend } from 'date-fns'

// Rate limiting — simple in-memory store (use Redis/KV in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 30
const RATE_WINDOW_MS = 60 * 1000 // 1 minute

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

// Business hours: 09:00–17:00 London time, Mon–Fri
const SLOT_DURATION_MINUTES = 30
const BUSINESS_START_HOUR = 9
const BUSINESS_END_HOUR = 17

function generateSlots(date: Date): string[] {
  const slots: string[] = []
  for (let h = BUSINESS_START_HOUR; h < BUSINESS_END_HOUR; h++) {
    for (let m = 0; m < 60; m += SLOT_DURATION_MINUTES) {
      const hh = String(h).padStart(2, '0')
      const mm = String(m).padStart(2, '0')
      slots.push(`${hh}:${mm}`)
    }
  }
  return slots
}

export async function GET(request: NextRequest) {
  // Rate limiting
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { searchParams } = new URL(request.url)
  const dateParam = searchParams.get('date') // YYYY-MM-DD

  if (!dateParam || !/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    return NextResponse.json({ error: 'Invalid date parameter' }, { status: 400 })
  }

  const requestedDate = parseISO(dateParam)

  // Don't allow past dates or weekends
  if (requestedDate < startOfDay(new Date())) {
    return NextResponse.json({ error: 'Date is in the past' }, { status: 400 })
  }
  if (isWeekend(requestedDate)) {
    return NextResponse.json({ slots: [], message: 'No availability on weekends' })
  }

  try {
    // Authenticate with Google Calendar API
    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/calendar.readonly'],
    })

    const calendar = google.calendar({ version: 'v3', auth })

    // Fetch free/busy for the requested date
    const timeMin = startOfDay(requestedDate).toISOString()
    const timeMax = endOfDay(requestedDate).toISOString()

    const freeBusyResponse = await calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        timeZone: 'Europe/London',
        items: [{ id: process.env.GOOGLE_CALENDAR_ID || 'primary' }],
      },
    })

    const busySlots =
      freeBusyResponse.data.calendars?.[process.env.GOOGLE_CALENDAR_ID || 'primary']?.busy ?? []

    // Generate all possible slots and mark as available/busy
    const allSlots = generateSlots(requestedDate)
    const availableSlots = allSlots.filter((timeStr) => {
      const [h, m] = timeStr.split(':').map(Number)
      const slotStart = new Date(requestedDate)
      slotStart.setHours(h, m, 0, 0)
      const slotEnd = new Date(slotStart)
      slotEnd.setMinutes(slotEnd.getMinutes() + SLOT_DURATION_MINUTES)

      // Check if this slot overlaps with any busy period
      const isBusy = busySlots.some((busy) => {
        if (!busy.start || !busy.end) return false
        const busyStart = new Date(busy.start)
        const busyEnd = new Date(busy.end)
        return slotStart < busyEnd && slotEnd > busyStart
      })

      return !isBusy
    })

    return NextResponse.json(
      {
        date: dateParam,
        timezone: 'Europe/London',
        slots: availableSlots,
      },
      {
        headers: {
          'Cache-Control': 'private, max-age=60', // Cache for 1 minute
        },
      }
    )
  } catch (error) {
    console.error('Calendar API error:', error)
    // Return a graceful fallback — don't expose internal errors
    return NextResponse.json(
      { error: 'Unable to fetch availability. Please try again or email directly.' },
      { status: 500 }
    )
  }
}
