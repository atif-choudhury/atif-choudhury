import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { EmailClient } from '@azure/communication-email'
import { z } from 'zod'
import { sanitise } from '@/lib/sanitise'
import { getCalendarAuth } from '@/lib/google-calendar'
import { getCode, deleteCode, isExpired, isMaxAttempts } from '@/lib/verification-store'

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000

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

// Validation schema
const bookingSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(254),
  organisation: z.string().max(200).optional(),
  enquiryType: z.enum(['speaking', 'advisory', 'media', 'partnership', 'other']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
  time: z.string().regex(/^\d{2}:\d{2}$/),        // HH:MM
  message: z.string().min(10).max(2000),
  verifyCode: z.string().length(6),
  bookingToken: z.string().min(32).max(128),
  website: z.string().max(0).optional(),           // Honeypot
})



const enquiryLabels: Record<string, string> = {
  speaking: 'Speaking / Event',
  advisory: 'Advisory Support',
  media: 'Media Enquiry',
  partnership: 'Partnership',
  other: 'General Enquiry',
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in 10 minutes.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const result = bookingSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: 'Validation failed', details: result.error.flatten().fieldErrors }, { status: 422 })
  }

  const data = result.data

  // Honeypot
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ success: true })
  }

  // ── Verify the email code ──────────────────────────────────────────────────
  const entry = getCode(data.bookingToken)
  if (!entry) {
    return NextResponse.json({ error: 'Verification code expired. Please request a new one.' }, { status: 400 })
  }
  if (isExpired(entry)) {
    deleteCode(data.bookingToken)
    return NextResponse.json({ error: 'Verification code expired. Please request a new one.' }, { status: 400 })
  }
  if (isMaxAttempts(entry)) {
    deleteCode(data.bookingToken)
    return NextResponse.json({ error: 'Too many incorrect attempts. Please request a new code.' }, { status: 400 })
  }
  if (entry.code !== data.verifyCode || entry.email.toLowerCase() !== data.email.toLowerCase()) {
    entry.attempts++
    return NextResponse.json({ error: 'Invalid verification code' }, { status: 400 })
  }
  // Code is valid — consume it
  deleteCode(data.bookingToken)

  const name = sanitise(data.name)
  const email = sanitise(data.email)
  const organisation = data.organisation ? sanitise(data.organisation) : ''
  const message = sanitise(data.message)
  const enquiryLabel = enquiryLabels[data.enquiryType] || data.enquiryType

  // Build event datetime strings in London timezone
  const [year, month, day] = data.date.split('-').map(Number)
  const [hour, minute] = data.time.split(':').map(Number)

  // ISO strings for the event (15-minute slot)
  const startDateTime = new Date(year, month - 1, day, hour, minute, 0)
  const endDateTime = new Date(year, month - 1, day, hour, minute + 15, 0)

  const formattedDate = startDateTime.toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
  const formattedTime = `${data.time} – ${String(endDateTime.getHours()).padStart(2, '0')}:${String(endDateTime.getMinutes()).padStart(2, '0')} (London)`

  // ============================================================
  // 1. Create Google Calendar event
  // ============================================================
  try {
    const auth = getCalendarAuth()
    const calendar = google.calendar({ version: 'v3', auth })

    await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
      sendUpdates: 'all', // sends Google Calendar invites to attendees
      requestBody: {
        summary: `Booking: ${name}${organisation ? ` — ${organisation}` : ''} (${enquiryLabel})`,
        description: `Enquiry type: ${enquiryLabel}\nOrganisation: ${organisation || 'Not provided'}\n\nMessage:\n${message}\n\nBooked via atifchoudhury.com`,
        start: {
          dateTime: startDateTime.toISOString(),
          timeZone: 'Europe/London',
        },
        end: {
          dateTime: endDateTime.toISOString(),
          timeZone: 'Europe/London',
        },
        attendees: [
          { email: process.env.GOOGLE_CALENDAR_ID || 'atif@callingallminds.com', displayName: 'Atif Choudhury' },
          { email, displayName: name },
        ],
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email', minutes: 24 * 60 }, // 24 hours before
            { method: 'popup', minutes: 30 },       // 30 minutes before
          ],
        },
      },
    })
  } catch (calendarError) {
    console.error('Google Calendar event creation failed:', calendarError)
    // Don't fail the whole request — still send the email notification
  }

  // ============================================================
  // 2. Send confirmation emails via Azure Communication Services
  // ============================================================
  const connectionString = process.env.AZURE_COMMUNICATION_CONNECTION_STRING
  if (connectionString) {
    const emailClient = new EmailClient(connectionString)

    const confirmationHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Booking confirmed</title></head>
<body style="font-family: Inter, system-ui, sans-serif; color: #1B2A4A; max-width: 600px; margin: 0 auto; padding: 24px;">
  <div style="background: #005F5F; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px; font-weight: 700;">Booking confirmed</h1>
    <p style="margin: 4px 0 0; color: #F8F5F0; font-size: 14px;">atifchoudhury.com</p>
  </div>
  <div style="background: #F8F5F0; padding: 24px; border: 1px solid #D4CFC8; border-top: none; border-radius: 0 0 8px 8px;">
    <p style="margin: 0 0 16px;">Hi ${name},</p>
    <p style="margin: 0 0 16px;">Your conversation with Atif Choudhury has been booked. Here are the details:</p>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
      <tr><td style="padding: 8px 0; font-weight: 600; width: 120px;">Date</td><td>${formattedDate}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Time</td><td>${formattedTime}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Type</td><td>${enquiryLabel}</td></tr>
      ${organisation ? `<tr><td style="padding: 8px 0; font-weight: 600;">Organisation</td><td>${organisation}</td></tr>` : ''}
    </table>
    <p style="margin: 0 0 8px;">You should also receive a Google Calendar invite shortly.</p>
    <p style="margin: 0 0 16px;">If you need to reschedule or have any questions, please email <a href="mailto:atif@callingallminds.com" style="color: #005F5F; text-decoration: underline;">atif@callingallminds.com</a>.</p>
    <p style="margin: 0;">Looking forward to speaking with you.</p>
  </div>
  <p style="font-size: 12px; color: #5A6A85; margin-top: 16px; text-align: center;">atifchoudhury.com</p>
</body>
</html>`

    const notificationHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New booking</title></head>
<body style="font-family: Inter, system-ui, sans-serif; color: #1B2A4A; max-width: 600px; margin: 0 auto; padding: 24px;">
  <div style="background: #005F5F; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px; font-weight: 700;">New booking — ${enquiryLabel}</h1>
    <p style="margin: 4px 0 0; color: #F8F5F0; font-size: 14px;">via atifchoudhury.com</p>
  </div>
  <div style="background: #F8F5F0; padding: 24px; border: 1px solid #D4CFC8; border-top: none; border-radius: 0 0 8px 8px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr><td style="padding: 8px 0; font-weight: 600; width: 140px;">Name</td><td>${name}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Email</td><td><a href="mailto:${email}" style="color: #005F5F; text-decoration: underline;">${email}</a></td></tr>
      ${organisation ? `<tr><td style="padding: 8px 0; font-weight: 600;">Organisation</td><td>${organisation}</td></tr>` : ''}
      <tr><td style="padding: 8px 0; font-weight: 600;">Date</td><td>${formattedDate}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Time</td><td>${formattedTime}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Type</td><td>${enquiryLabel}</td></tr>
    </table>
    <hr style="border: none; border-top: 1px solid #D4CFC8; margin: 16px 0;">
    <h2 style="font-size: 16px; margin: 0 0 8px;">Message</h2>
    <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
  </div>
</body>
</html>`

    try {
      // Confirmation to the visitor
      await emailClient.beginSend({
        senderAddress: process.env.EMAIL_FROM || 'noreply@atifchoudhury.com',
        recipients: { to: [{ address: email, displayName: name }] },
        content: {
          subject: `Booking confirmed — ${formattedDate} at ${data.time}`,
          html: confirmationHtml,
          plainText: `Your booking with Atif Choudhury is confirmed.\n\nDate: ${formattedDate}\nTime: ${formattedTime}\nType: ${enquiryLabel}\n\nA Google Calendar invite has been sent separately.\n\nFor any changes: atif@callingallminds.com`,
        },
      })

      // Notification to Atif
      await emailClient.beginSend({
        senderAddress: process.env.EMAIL_FROM || 'noreply@atifchoudhury.com',
        recipients: { to: [{ address: process.env.EMAIL_TO || 'atif@callingallminds.com', displayName: 'Atif Choudhury' }] },
        content: {
          subject: `New booking: ${name} — ${formattedDate} at ${data.time}`,
          html: notificationHtml,
          plainText: `New booking via atifchoudhury.com\n\nName: ${name}\nEmail: ${email}\nOrganisation: ${organisation || 'Not provided'}\nDate: ${formattedDate}\nTime: ${formattedTime}\nType: ${enquiryLabel}\n\nMessage:\n${message}`,
        },
        replyTo: [{ address: email, displayName: name }],
      })
    } catch (emailError) {
      console.error('Email send error:', emailError)
      // Don't fail — calendar event was already created
    }
  }

  return NextResponse.json({ success: true })
}
