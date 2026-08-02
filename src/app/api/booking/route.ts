import { NextRequest, NextResponse } from 'next/server'
import { EmailClient } from '@azure/communication-email'
import { z } from 'zod'
import { sanitise } from '@/lib/sanitise'
import { createCalendarEvent, addMinutes, SLOT_DURATION_MIN } from '@/lib/google-calendar'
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
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  message: z.string().min(10).max(2000),
  verifyCode: z.string().length(6),
  bookingToken: z.string().min(32).max(128),
  website: z.string().max(0).optional(), // Honeypot
})

const enquiryLabels: Record<string, string> = {
  speaking: 'Speaking / Event',
  advisory: 'Advisory Support',
  media: 'Media Enquiry',
  partnership: 'Partnership',
  other: 'General Enquiry',
}

function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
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

  // ── Verify the email code ──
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
  const formattedDate = formatDate(data.date)
  const endTime = addMinutes(data.time, SLOT_DURATION_MIN)
  const formattedTime = `${data.time} – ${endTime} (London)`

  // ══════════════════════════════════════════════════════════════
  // 1. Create Google Calendar event (with Meet link + invite)
  // ══════════════════════════════════════════════════════════════
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'
  let meetLink = ''

  const calResult = await createCalendarEvent({
    calendarId,
    attendeeEmail: email,
    attendeeName: name,
    organisation,
    enquiryType: enquiryLabel,
    date: data.date,
    time: data.time,
    message,
  })

  if (calResult.success) {
    meetLink = calResult.meetLink || ''
    console.log(`[Booking] Calendar event created: ${calResult.eventId}, meet: ${meetLink}`)
  } else {
    console.error(`[Booking] Calendar event failed: ${calResult.error}`)
  }

  // ══════════════════════════════════════════════════════════════
  // 2. Send confirmation emails via Azure Communication Services
  // ══════════════════════════════════════════════════════════════
  const connectionString = process.env.AZURE_COMMUNICATION_CONNECTION_STRING
  if (connectionString) {
    const emailClient = new EmailClient(connectionString)

    const meetSection = meetLink
      ? `<div style="background:#E8F5F5;border:1px solid #B2DFDB;border-radius:8px;padding:16px;margin:16px 0;">
          <p style="margin:0 0 8px;font-weight:600;color:#005F5F;">Join via Google Meet</p>
          <a href="${meetLink}" style="color:#005F5F;text-decoration:underline;word-break:break-all;">${meetLink}</a>
         </div>`
      : ''

    const confirmationHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Booking confirmed</title></head>
<body style="font-family: Inter, system-ui, sans-serif; color: #1B2A4A; max-width: 600px; margin: 0 auto; padding: 24px;">
  <div style="background: #005F5F; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px; font-weight: 700;">Booking confirmed</h1>
    <p style="margin: 4px 0 0; font-size: 14px;"><a href="https://atifchoudhury.com" style="color: #FFFFFF !important; text-decoration: none !important;">atifchoudhury.com</a></p>
  </div>
  <div style="background: #F8F5F0; padding: 24px; border: 1px solid #D4CFC8; border-top: none; border-radius: 0 0 8px 8px;">
    <p style="margin: 0 0 16px;">Hi ${name},</p>
    <p style="margin: 0 0 16px;">Your conversation with Atif Choudhury has been booked. Here are the details:</p>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
      <tr><td style="padding: 8px 0; font-weight: 600; width: 120px;">Date</td><td>${formattedDate}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Time</td><td>${formattedTime}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Duration</td><td>${SLOT_DURATION_MIN} minutes</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600;">Type</td><td>${enquiryLabel}</td></tr>
      ${organisation ? `<tr><td style="padding: 8px 0; font-weight: 600;">Organisation</td><td>${organisation}</td></tr>` : ''}
    </table>
    ${meetSection}
    ${message ? `<hr style="border: none; border-top: 1px solid #D4CFC8; margin: 16px 0;"><p style="margin: 0 0 4px; font-weight: 600;">Your message:</p><p style="margin: 0 0 16px; white-space: pre-wrap; line-height: 1.6; color: #5A6A85;">${message}</p>` : ''}
    <p style="margin: 0 0 8px;">A Google Calendar invite has been sent to your email with the meeting details.</p>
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
    <p style="margin: 4px 0 0; font-size: 14px;"><a href="https://atifchoudhury.com" style="color: #FFFFFF !important; text-decoration: none !important;">via atifchoudhury.com</a></p>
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
    ${meetLink ? `<div style="background:#E8F5F5;border:1px solid #B2DFDB;border-radius:8px;padding:16px;margin:16px 0;"><p style="margin:0 0 8px;font-weight:600;color:#005F5F;">Meeting Link</p><a href="${meetLink}" style="color:#005F5F;word-break:break-all;">${meetLink}</a></div>` : ''}
    <hr style="border: none; border-top: 1px solid #D4CFC8; margin: 16px 0;">
    <h2 style="font-size: 16px; margin: 0 0 8px;">Message</h2>
    <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
  </div>
</body>
</html>`

    try {
      // Confirmation to the visitor
      const confirmPoller = await emailClient.beginSend({
        senderAddress: process.env.EMAIL_FROM || 'DoNotReply@atifchoudhury.com',
        recipients: { to: [{ address: email, displayName: name }] },
        content: {
          subject: `Booking confirmed — ${formattedDate} at ${data.time}`,
          html: confirmationHtml,
          plainText: `Booking confirmed. Date: ${formattedDate}. Time: ${formattedTime}. ${meetLink ? `Join: ${meetLink}` : ''}`,
        },
      })
      await confirmPoller.pollUntilDone()

      // Notification to Atif
      const notifyPoller = await emailClient.beginSend({
        senderAddress: process.env.EMAIL_FROM || 'DoNotReply@atifchoudhury.com',
        recipients: { to: [{ address: process.env.EMAIL_TO || 'atif@callingallminds.com' }] },
        content: {
          subject: `New booking: ${name} — ${enquiryLabel} — ${formattedDate}`,
          html: notificationHtml,
          plainText: `New booking from ${name} (${email}). ${formattedDate} at ${data.time}. Type: ${enquiryLabel}. Message: ${message}`,
        },
      })
      await notifyPoller.pollUntilDone()
    } catch (emailError) {
      console.error('Email send error:', emailError)
    }
  }

  return NextResponse.json({ success: true, meetLink })
}
