'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { getConsent, type ConsentState } from '@/components/layout/CookieConsent'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    posthog?: {
      init: (key: string, options: Record<string, unknown>) => void
      capture: (event: string, properties?: Record<string, unknown>) => void
      opt_in_capturing: () => void
      opt_out_capturing: () => void
    }
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const PH_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const PH_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://at.callingallminds.com'
const PH_UI_HOST = 'https://eu.posthog.com'

function initGA() {
  if (!GA_ID || typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.gtag = function (...args: unknown[]) {
    window.dataLayer!.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    cookie_flags: 'SameSite=Strict;Secure',
  })
}

function initPostHog() {
  if (!PH_KEY || typeof window === 'undefined') return
  import('posthog-js').then(({ default: posthog }) => {
    if (!window.posthog) {
      posthog.init(PH_KEY, {
        api_host: PH_HOST,
        ui_host: PH_UI_HOST,
        defaults: '2026-05-30',
        person_profiles: 'identified_only',
        capture_pageview: false, // We handle this manually
        persistence: 'localStorage',
        opt_out_capturing_by_default: false,
      })
      window.posthog = posthog as unknown as typeof window.posthog
    }
  })
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Initialise analytics based on stored consent
  useEffect(() => {
    const consent = getConsent()
    if (consent?.analytics) {
      initGA()
      initPostHog()
    }

    // Listen for consent changes (from cookie banner)
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<ConsentState>).detail
      if (detail.analytics) {
        initGA()
        initPostHog()
      } else {
        // Opt out
        window.posthog?.opt_out_capturing()
        // GA: set consent denied
        window.gtag?.('consent', 'update', {
          analytics_storage: 'denied',
        })
      }
    }
    window.addEventListener('consent-updated', handler)
    return () => window.removeEventListener('consent-updated', handler)
  }, [])

  // Track page views on route change
  useEffect(() => {
    const consent = getConsent()
    if (!consent?.analytics) return

    // GA4 page view
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
    })

    // PostHog page view
    window.posthog?.capture('$pageview', { $current_url: window.location.href })
  }, [pathname])

  return (
    <>
      {/* GA4 script — only loaded after consent check in useEffect */}
      {GA_ID && (
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                wait_for_update: 500
              });
            `,
          }}
        />
      )}
      {GA_ID && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
          id="gtag-script"
        />
      )}
      {children}
    </>
  )
}
