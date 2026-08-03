'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'

const pageLabels: Record<string, string> = {
  about: 'About',
  thinking: 'Thinking',
  speaking: 'Speaking',
  'calling-all-minds': 'Calling All Minds',
  contact: 'Contact',
  book: 'Book a Conversation',
  podcast: 'Podcast',
  'cookie-policy': 'Cookie Policy',
}

export function Breadcrumb() {
  const pathname = usePathname()

  // Don't show on homepage
  if (pathname === '/') return null

  const segments = pathname.split('/').filter(Boolean)
  const crumbs = [
    { label: 'Home', href: '/' },
    ...segments.map((seg, i) => ({
      label: pageLabels[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
      href: '/' + segments.slice(0, i + 1).join('/'),
    })),
  ]

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: `https://atifchoudhury.com${crumb.href}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="bg-cream border-b border-border-subtle"
      >
        <div className="container-content">
          <ol
            className="flex items-center gap-1 py-2 font-sans text-body-sm text-text-muted overflow-x-auto"
            role="list"
          >
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1
              return (
                <li key={crumb.href} className="flex items-center gap-1 flex-shrink-0">
                  {index === 0 && (
                    <Home size={13} aria-hidden="true" className="text-text-muted" />
                  )}
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="text-navy font-medium"
                    >
                      {crumb.label}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={crumb.href}
                        className="hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1 rounded transition-colors duration-150"
                      >
                        {crumb.label}
                      </Link>
                      <ChevronRight size={12} aria-hidden="true" className="text-text-muted flex-shrink-0" />
                    </>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </nav>
    </>
  )
}
