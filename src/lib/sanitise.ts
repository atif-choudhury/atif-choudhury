/**
 * Server-safe HTML sanitiser — strips all HTML tags and dangerous characters.
 * Replaces isomorphic-dompurify which has an ESM/CJS incompatibility on Vercel.
 * For API routes we only need plain text — no HTML is ever rendered from these values.
 */
export function sanitise(value: string): string {
  return value
    // Remove all HTML tags
    .replace(/<[^>]*>/g, '')
    // Remove HTML entities that could be used for injection
    .replace(/&(?:amp|lt|gt|quot|#x27|#x2F|#96|apos);/gi, '')
    // Remove null bytes
    .replace(/\0/g, '')
    // Trim whitespace
    .trim()
}
