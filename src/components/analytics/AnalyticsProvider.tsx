'use client'

// Analytics temporarily disabled for AXS scanner debugging
// Re-enable by restoring GA4 and PostHog initialisation

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
