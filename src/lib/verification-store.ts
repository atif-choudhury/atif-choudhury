/**
 * In-memory verification code store.
 * Shared between /api/verify-code (write) and /api/booking (read/delete).
 *
 * Note: Vercel serverless functions may run in separate instances, so a cold
 * start can reset this store. The 15-minute expiry is intentionally short.
 * For production scale, replace with Vercel KV or Redis.
 */

export interface VerificationEntry {
  code: string
  email: string
  expiresAt: number
  attempts: number
}

// Module-level singleton — persists across requests within the same instance
export const verificationStore = new Map<string, VerificationEntry>()

export function storeCode(bookingToken: string, entry: VerificationEntry): void {
  verificationStore.set(bookingToken, entry)
}

export function getCode(bookingToken: string): VerificationEntry | undefined {
  return verificationStore.get(bookingToken)
}

export function deleteCode(bookingToken: string): void {
  verificationStore.delete(bookingToken)
}

export function isExpired(entry: VerificationEntry): boolean {
  return Date.now() > entry.expiresAt
}

export function isMaxAttempts(entry: VerificationEntry): boolean {
  return entry.attempts >= 5
}
