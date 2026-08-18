'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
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

/**
 * GA4 measurement IDs are public identifiers, not secrets. The fallback keeps
 * the live site collecting data if a Vercel environment value is malformed.
 */
const FALLBACK_GA_ID = 'G-NMBJ9EFXKY'
const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
const GA_ID = rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : FALLBACK_GA_ID

const PH_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const PH_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://at.callingallminds.com'
const PH_UI_HOST = 'https://eu.posthog.com'

function configureGA4() {
  if (typeof window === 'undefined') return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function (...args: unknown[]) {
    window.dataLayer!.push(args)
  }

  const selector = `script[data-ga4-measurement-id="${GA_ID}"]`
  const existingScript = document.querySelector(selector)

  // A visitor may change consent more than once. Once the tag is configured,
  // only the consent state needs updating.
  if (existingScript) {
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    return
  }

  // Start in denied state, then grant only after the visitor has consented.
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    cookie_flags: 'SameSite=Strict;Secure',
    send_page_view: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  script.dataset.ga4MeasurementId = GA_ID
  document.head.appendChild(script)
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
        capture_pageview: false,
        persistence: 'localStorage',
        opt_out_capturing_by_default: false,
      })
      window.posthog = posthog as unknown as typeof window.posthog
    } else {
      window.posthog.opt_in_capturing()
    }
  })
}

function trackPageView(pathname: string) {
  if (typeof window === 'undefined') return

  window.gtag?.('event', 'page_view', {
    page_path: pathname,
    page_location: window.location.href,
  })
  window.posthog?.capture('$pageview', { $current_url: window.location.href })
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Initialise analytics only after stored analytics consent is available.
  useEffect(() => {
    const consent = getConsent()
    if (consent?.analytics) {
      configureGA4()
      initPostHog()
    }

    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ConsentState>).detail
      if (detail.analytics) {
        configureGA4()
        initPostHog()
        // The current route has not changed, so send its initial page view now.
        trackPageView(window.location.pathname)
      } else {
        window.posthog?.opt_out_capturing()
        window.gtag?.('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        })
      }
    }

    window.addEventListener('consent-updated', handler)
    return () => window.removeEventListener('consent-updated', handler)
  }, [])

  // Track each route transition for visitors who have granted analytics consent.
  useEffect(() => {
    const consent = getConsent()
    if (!consent?.analytics) return

    configureGA4()
    trackPageView(pathname)
  }, [pathname])

  return <>{children}</>
}
