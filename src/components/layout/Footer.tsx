import Link from 'next/link'
import Image from 'next/image'
import { Mail } from 'lucide-react'

// LinkedIn and X/Twitter SVG icons (lucide-react v1 removed branded icons)
function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

const footerNav = [
  { href: '/about', label: 'About' },
  { href: '/thinking', label: 'Thinking' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/calling-all-minds', label: 'Calling All Minds' },
  { href: '/contact', label: 'Contact' },
]

const legalNav = [
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/cookie-policy#manage', label: 'Cookie Settings', id: 'open-cookie-settings' },
]

const socialLinks = [
  {
    href: 'https://uk.linkedin.com/in/atif-choudhury',
    label: 'Atif Choudhury on LinkedIn',
    icon: LinkedInIcon,
  },
  {
    href: 'https://x.com/AtifChoudhury',
    label: 'Atif Choudhury on X (Twitter)',
    icon: XIcon,
  },
  {
    href: 'mailto:atif@callingallminds.com',
    label: 'Email Atif Choudhury',
    icon: Mail,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white" role="contentinfo">
      {/* Footer CTA band */}
      <div className="border-b border-white/10">
        <div className="container-content py-14 md:py-18 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-serif text-display-md text-white mb-3">
              Better systems begin<br />
              <span className="text-white">with better questions.</span>
            </h2>
            <p className="font-sans text-body-md text-white/75">
              For speaking, advisory work, partnerships or media enquiries.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-semibold text-body-sm bg-teal text-white hover:bg-teal-dark hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy transition-colors duration-150"
            >
              Book a conversation
            </Link>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="container-content py-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          {/* Brand */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="font-sans font-bold text-white tracking-wide text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded"
              aria-label="Atif Choudhury — home"
            >
              ATIF CHOUDHURY
            </Link>
            <p className="mt-2 font-sans text-body-sm text-white/60 max-w-xs">
              Inclusive systems thinker, speaker and advisor.
            </p>
            <div className="mt-4">
              <Link
                href="https://callingallminds.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Calling All Minds — visit website"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded"
              >
                <Image
                  src="/images/calling-all-minds-logo.webp"
                  alt="Calling All Minds"
                  width={140}
                  height={40}
                  className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity duration-150"
                />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-2" role="list">
              {footerNav.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-body-sm text-white/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                aria-label={label}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-navy transition-colors duration-150"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-sans text-body-sm text-white/50">
            &copy; {currentYear} Atif Choudhury. All rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="flex items-center gap-4" role="list">
              {legalNav.map(({ href, label, id }) => (
                <li key={href}>
                  <Link
                    href={href}
                    id={id}
                    className="font-sans text-body-sm text-white/50 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
