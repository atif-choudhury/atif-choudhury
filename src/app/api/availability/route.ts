import { NextRequest, NextResponse } from 'next/server'
import {
  getFreeBusy,
  londonLocalToUtcIso,
  addMinutes,
  generateSlots,
  isWeekendDate,
  getTodayLondon,
  SLOT_DURATION_MIN,
  DAY_START_H,
  DAY_END_H,
} from '@/lib/google-calendar'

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

const ALL_SLOTS = generateSlots()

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
  if (dateParam < getTodayLondon()) {
    return NextResponse.json({ error: 'Date is in the past' }, { status: 400 })
  }

  if (isWeekendDate(dateParam)) {
    return NextResponse.json({ slots: [], message: 'No availability on weekends' })
  }

  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'

  try {
    // Query free/busy for the full business day
    const startIso = londonLocalToUtcIso(dateParam, `${String(DAY_START_H).padStart(2, '0')}:00`)
    const endIso = londonLocalToUtcIso(dateParam, `${String(DAY_END_H).padStart(2, '0')}:00`)

    const busyPeriods = await getFreeBusy(calendarId, startIso, endIso)

    // Filter out busy slots
    const availableSlots = ALL_SLOTS.filter((timeStr) => {
      const slotStartIso = londonLocalToUtcIso(dateParam, timeStr)
      const slotEndIso = londonLocalToUtcIso(dateParam, addMinutes(timeStr, SLOT_DURATION_MIN))
      const slotStartMs = new Date(slotStartIso).getTime()
      const slotEndMs = new Date(slotEndIso).getTime()

      return !busyPeriods.some(b => b.s < slotEndMs && b.e > slotStartMs)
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
