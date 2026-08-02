import { NextRequest, NextResponse } from 'next/server'
import { EmailClient } from '@azure/communication-email'
import { sanitise } from '@/lib/sanitise'
import { storeCode } from '@/lib/verification-store'
import crypto from 'crypto'

// Rate limiting per IP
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

function generateCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please wait 10 minutes.' }, { status: 429 })
  }

  let body: unknown
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { email, name } = body as { email?: string; name?: string }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
  }

  const safeEmail = sanitise(email)
  const safeName = sanitise(name || 'there')
  const code = generateCode()
  const bookingToken = crypto.randomBytes(32).toString('hex')
  const expiresAt = Date.now() + 15 * 60 * 1000 // 15 minutes

  storeCode(bookingToken, { code, email: safeEmail, expiresAt, attempts: 0 })

  // Send the code via Azure Communication Services
  const connectionString = process.env.AZURE_COMMUNICATION_CONNECTION_STRING
  if (!connectionString) {
    console.error('AZURE_COMMUNICATION_CONNECTION_STRING not set')
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })
  }

  const emailClient = new EmailClient(connectionString)

  const html = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Your booking verification code</title></head>
<body style="font-family: Inter, system-ui, sans-serif; color: #1B2A4A; max-width: 480px; margin: 0 auto; padding: 24px;">
  <div style="background: #005F5F; color: white; padding: 20px 24px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 18px; font-weight: 700;">Verify your booking</h1>
    <p style="margin: 4px 0 0; font-size: 13px;"><a href="https://atifchoudhury.com" style="color: #FFFFFF !important; text-decoration: none !important;">atifchoudhury.com</a></p>
  </div>
  <div style="background: #F8F5F0; padding: 24px; border: 1px solid #D4CFC8; border-top: none; border-radius: 0 0 8px 8px;">
    <p style="margin: 0 0 16px;">Hi ${safeName},</p>
    <p style="margin: 0 0 20px;">Use the code below to confirm your booking with Atif Choudhury. This code expires in 15 minutes.</p>
    <div style="background: white; border: 2px solid #005F5F; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 20px;">
      <span style="font-size: 36px; font-weight: 700; letter-spacing: 0.3em; color: #005F5F;">${code}</span>
    </div>
    <p style="margin: 0; font-size: 13px; color: #5A6A85;">If you did not request this code, you can safely ignore this email.</p>
  </div>
  <p style="font-size: 12px; color: #5A6A85; margin-top: 16px; text-align: center;">atifchoudhury.com</p>
</body>
</html>`

  try {
    await emailClient.beginSend({
      senderAddress: process.env.EMAIL_FROM || 'DoNotReply@atifchoudhury.com',
      recipients: { to: [{ address: safeEmail, displayName: safeName }] },
      content: {
        subject: `Your booking code: ${code}`,
        html,
        plainText: `Hi ${safeName},\n\nYour booking verification code is: ${code}\n\nThis code expires in 15 minutes.\n\nIf you did not request this, please ignore this email.\n\natifchoudhury.com`,
      },
    })
  } catch (err) {
    console.error('Failed to send verification code email:', err)
    return NextResponse.json({ error: 'Failed to send verification code. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ success: true, bookingToken })
}
