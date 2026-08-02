// ============================================================
// Shared Types
// ============================================================

export type ContentType = 'article' | 'video' | 'talk' | 'interview' | 'podcast'

export type ThinkingTheme =
  | 'participation-systems'
  | 'social-enterprise-solidarity'
  | 'neuroinclusion-accessibility'
  | 'race-class-belonging'
  | 'technology-work-future'

export interface ThinkingItem {
  id: string
  type: ContentType
  title: string
  publication: string
  date: string
  readTime?: string
  watchTime?: string
  excerpt?: string
  href: string
  image?: string
  featured?: boolean
  theme?: ThinkingTheme
}

export interface SpeakingTopic {
  id: string
  title: string
  description: string
  outcomes: string[]
  audience: string
  formats: string[]
  icon?: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  organisation: string
  image?: string
}

export interface TimeSlot {
  time: string
  available: boolean
  dateTime: string // ISO 8601
}

export interface BookingFormData {
  name: string
  email: string
  organisation: string
  enquiryType: 'speaking' | 'advisory' | 'media' | 'partnership' | 'other'
  date: string
  time: string
  message: string
}

export interface ContactFormData {
  name: string
  email: string
  organisation?: string
  subject: string
  message: string
}

export interface VerifyCodeData {
  email: string
  code: string
  bookingToken: string
}
