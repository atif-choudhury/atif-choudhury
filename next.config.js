/** @type {import('next').NextConfig} */

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://app.posthog.com https://eu.posthog.com https://at.callingallminds.com https://calendar.google.com https://apis.google.com https://callingallminds.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://callingallminds.com https://cdnjs.cloudflare.com https://fonts.cdnfonts.com;
  font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com https://fonts.cdnfonts.com;
  img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://lh3.googleusercontent.com https://callingallminds.com https://axspassport.com;
  connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://app.posthog.com https://eu.posthog.com https://at.callingallminds.com https://www.googleapis.com https://calendar.google.com https://callingallminds.com;
  frame-src 'self' https://calendar.google.com https://www.google.com;
  media-src 'self' data: blob:;
  worker-src 'self' blob:;
  child-src 'self' blob:;
  frame-ancestors 'self' https://callingallminds.com https://*.callingallminds.com;
  base-uri 'self';
  form-action 'self';
  upgrade-insecure-requests;
`.replace(/\s{2,}/g, ' ').trim()

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy,
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
]

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'callingallminds.com',
      },
      {
        protocol: 'https',
        hostname: 'axspassport.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      // Cache static assets aggressively
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  // Redirect www to non-www
  async redirects() {
    return [
      {
        source: '/(.*)',
        has: [{ type: 'host', value: 'www.atifchoudhury.com' }],
        destination: 'https://atifchoudhury.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
