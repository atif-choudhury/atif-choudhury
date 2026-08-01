import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { CookieConsent } from '@/components/layout/CookieConsent'
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider'

// ============================================================
// Fonts
// ============================================================
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
})

// ============================================================
// Metadata
// ============================================================
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://atifchoudhury.com'),
  title: {
    default: 'Atif Choudhury — Inclusive Systems Thinker, Speaker & Advisor',
    template: '%s | Atif Choudhury',
  },
  description:
    'Atif Choudhury is an inclusive systems thinker, keynote speaker, and advisor helping organisations design better futures for disabled and neurodivergent people through technology, culture and practical change.',
  keywords: [
    'Atif Choudhury',
    'neurodiversity keynote speaker',
    'inclusion consultant',
    'accessibility speaker',
    'disability inclusion',
    'neurodiversity at work',
    'The Anticipatory Welcome',
    'Calling All Minds',
    'social enterprise speaker',
  ],
  authors: [{ name: 'Atif Choudhury', url: 'https://atifchoudhury.com' }],
  creator: 'Atif Choudhury',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://atifchoudhury.com',
    siteName: 'Atif Choudhury',
    title: 'Atif Choudhury — Inclusive Systems Thinker, Speaker & Advisor',
    description:
      'Helping organisations design better futures for disabled and neurodivergent people through technology, culture and practical change.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Atif Choudhury — Inclusive Systems Thinker, Speaker & Advisor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AtifChoudhury',
    creator: '@AtifChoudhury',
    title: 'Atif Choudhury — Inclusive Systems Thinker, Speaker & Advisor',
    description:
      'Helping organisations design better futures for disabled and neurodivergent people through technology, culture and practical change.',
    images: ['/images/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://atifchoudhury.com',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#005F5F',
}

// ============================================================
// Root Layout
// ============================================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* AXS Toolbar — API key injected via env variable */}
        {process.env.NEXT_PUBLIC_AXS_TOOLBAR_API_KEY && (
          <script
            src={`https://cdn.axstoolbar.com/widget.js?key=${process.env.NEXT_PUBLIC_AXS_TOOLBAR_API_KEY}`}
            async
            defer
          />
        )}
        {/* Structured Data — Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Atif Choudhury',
              url: 'https://atifchoudhury.com',
              image: 'https://atifchoudhury.com/images/atif-choudhury-headshot.jpg',
              sameAs: [
                'https://uk.linkedin.com/in/atif-choudhury',
                'https://x.com/AtifChoudhury',
                'https://www.instagram.com/atifchoudhury_/',
                'https://callingallminds.com/team/atif-choudhury',
              ],
              jobTitle: 'Inclusive Systems Thinker, Speaker & Advisor',
              worksFor: {
                '@type': 'Organization',
                name: 'Calling All Minds',
                url: 'https://callingallminds.com',
              },
              description:
                'Atif Choudhury is an inclusive systems thinker, keynote speaker, and advisor helping organisations design better futures for disabled and neurodivergent people.',
              knowsAbout: [
                'Neurodiversity',
                'Accessibility',
                'Inclusion',
                'Assistive Technology',
                'Social Enterprise',
                'Systems Change',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Skip navigation link for keyboard users */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <AnalyticsProvider>
          <Navigation />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </AnalyticsProvider>
      </body>
    </html>
  )
}
