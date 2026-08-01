import { NextRequest, NextResponse } from 'next/server'
import { EmailClient } from '@azure/communication-email'
import DOMPurify from 'isomorphic-dompurify'
import { z } from 'zod'

// ============================================================
// Rate limiting
// ============================================================
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes per IP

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

// ============================================================
// Input validation schema
// ============================================================
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(254),
  organisation: z.string().max(200).optional(),
  enquiryType: z.enum(['speaking', 'advisory', 'media', 'partnership', 'other']),
  eventDate: z.string().optional(),
  eventLocation: z.string().max(200).optional(),
  audienceSize: z.string().max(100).optional(),
  message: z.string().min(10).max(2000),
  preferredTime: z.string().optional(),
  // Honeypot field — must be empty
  website: z.string().max(0).optional(),
})

function sanitise(value: string): string {
  return DOMPurify.sanitize(value, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim()
}

const enquiryTypeLabels: Record<string, string> = {
  speaking: 'Speaking / Event',
  advisory: 'Advisory Support',
  media: 'Media Enquiry',
  partnership: 'Partnership',
  other: 'General Enquiry',
}

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in 10 minutes.' },
      { status: 429 }
    )
  }

  // Parse body
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  // Validate
  const result = contactSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: result.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const data = result.data

  // Honeypot check — bots fill this field
  if (data.website && data.website.length > 0) {
    // Silently succeed to fool bots
    return NextResponse.json({ success: true })
  }

  // Sanitise all string fields
  const name = sanitise(data.name)
  const email = sanitise(data.email)
  const organisation = data.organisation ? sanitise(data.organisation) : ''
  const message = sanitise(data.message)
  const eventDate = data.eventDate ? sanitise(data.eventDate) : ''
  const eventLocation = data.eventLocation ? sanitise(data.eventLocation) : ''
  const audienceSize = data.audienceSize ? sanitise(data.audienceSize) : ''
  const preferredTime = data.preferredTime ? sanitise(data.preferredTime) : ''
  const enquiryLabel = enquiryTypeLabels[data.enquiryType] || data.enquiryType

  // ============================================================
  // Send email via Azure Communication Services
  // ============================================================
  const connectionString = process.env.AZURE_COMMUNICATION_CONNECTION_STRING
  if (!connectionString) {
    console.error('AZURE_COMMUNICATION_CONNECTION_STRING not set')
    return NextResponse.json(
      { error: 'Email service not configured. Please email atif@callingallminds.com directly.' },
      { status: 500 }
    )
  }

  const emailClient = new EmailClient(connectionString)

  const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New enquiry from ${name}</title></head>
<body style="font-family: Inter, system-ui, sans-serif; color: #1B2A4A; max-width: 600px; margin: 0 auto; padding: 24px;">
  <div style="background: #005F5F; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px; font-weight: 700;">New enquiry — ${enquiryLabel}</h1>
    <p style="margin: 4px 0 0; opacity: 0.8; font-size: 14px;">via atifchoudhury.com</p>
  </div>
  <div style="background: #F8F5F0; padding: 24px; border: 1px solid #D4CFC8; border-top: none; border-radius: 0 0 8px 8px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr><td style="padding: 8px 0; font-weight: 600; width: 140px; vertical-align: top;">Name</td><td style="padding: 8px 0;">${name}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #005F5F;">${email}</a></td></tr>
      ${organisation ? `<tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Organisation</td><td style="padding: 8px 0;">${organisation}</td></tr>` : ''}
      <tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Enquiry type</td><td style="padding: 8px 0;">${enquiryLabel}</td></tr>
      ${eventDate ? `<tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Event date</td><td style="padding: 8px 0;">${eventDate}</td></tr>` : ''}
      ${eventLocation ? `<tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Location</td><td style="padding: 8px 0;">${eventLocation}</td></tr>` : ''}
      ${audienceSize ? `<tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Audience size</td><td style="padding: 8px 0;">${audienceSize}</td></tr>` : ''}
      ${preferredTime ? `<tr><td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Preferred time</td><td style="padding: 8px 0;">${preferredTime}</td></tr>` : ''}
    </table>
    <hr style="border: none; border-top: 1px solid #D4CFC8; margin: 16px 0;">
    <h2 style="font-size: 16px; margin: 0 0 8px;">Message</h2>
    <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
  </div>
  <p style="font-size: 12px; color: #5A6A85; margin-top: 16px; text-align: center;">
    Sent from atifchoudhury.com · ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}
  </p>
</body>
</html>
`

  const emailPlainText = `
New enquiry — ${enquiryLabel}
via atifchoudhury.com

Name: ${name}
Email: ${email}
${organisation ? `Organisation: ${organisation}\n` : ''}Enquiry type: ${enquiryLabel}
${eventDate ? `Event date: ${eventDate}\n` : ''}${eventLocation ? `Location: ${eventLocation}\n` : ''}${audienceSize ? `Audience size: ${audienceSize}\n` : ''}${preferredTime ? `Preferred time: ${preferredTime}\n` : ''}
Message:
${message}

---
Sent: ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}
`

  try {
    const poller = await emailClient.beginSend({
      senderAddress: process.env.EMAIL_FROM || 'noreply@atifchoudhury.com',
      recipients: {
        to: [
          {
            address: process.env.EMAIL_TO || 'atif@callingallminds.com',
            displayName: 'Atif Choudhury',
          },
        ],
        // CC the sender a copy of their enquiry
        cc: [{ address: email, displayName: name }],
      },
      content: {
        subject: `New ${enquiryLabel} enquiry from ${name}`,
        html: emailHtml,
        plainText: emailPlainText,
      },
      replyTo: [{ address: email, displayName: name }],
    })

    const sendResult = await poller.pollUntilDone()

    if (sendResult.status === 'Succeeded') {
      return NextResponse.json({ success: true })
    } else {
      console.error('Email send failed:', sendResult)
      return NextResponse.json(
        { error: 'Failed to send message. Please email atif@callingallminds.com directly.' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Azure email error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please email atif@callingallminds.com directly.' },
      { status: 500 }
    )
  }
}
