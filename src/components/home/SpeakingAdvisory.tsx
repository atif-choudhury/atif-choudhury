import Link from 'next/link'
import { Calendar, Mic, Users } from 'lucide-react'
import { BookingWidget } from './BookingWidget'

const engagements = [
  {
    icon: Calendar,
    title: 'Book Atif',
    description: 'Schedule a conversation',
    href: '/contact',
  },
  {
    icon: Mic,
    title: 'Invite Atif to speak',
    description: 'Conferences, events and panel discussions',
    href: '/contact?type=speaking',
  },
  {
    icon: Users,
    title: 'Discuss advisory support',
    description: 'Strategy, systems change and product guidance',
    href: '/contact?type=advisory',
  },
]

export function SpeakingAdvisory() {
  return (
    <section
      className="section-py bg-cream"
      aria-labelledby="speaking-advisory-heading"
    >
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left — text */}
          <div>
            <p className="section-label mb-3">Speaking, advisory &amp; strategic conversations</p>
            <h2
              id="speaking-advisory-heading"
              className="font-serif text-display-lg text-navy mb-5"
            >
              Let&apos;s have a meaningful{' '}
              <span className="text-teal">conversation</span>.
            </h2>
            <p className="font-sans text-body-lg text-text-secondary mb-8 max-w-prose-wide">
              Atif is available for talks, panels, workshops and advisory conversations with
              organisations working on inclusion, neurodiversity, disability, assistive technology
              and workplace change.
            </p>

            {/* Engagement options */}
            <ul className="space-y-4" role="list">
              {engagements.map(({ icon: Icon, title, description, href }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="group flex items-center gap-4 p-4 rounded-xl border border-border-subtle bg-white hover:border-teal/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 transition-all duration-200"
                  >
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-lighter flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <Icon size={18} className="text-teal" />
                    </div>
                    <div>
                      <span className="block font-sans font-semibold text-body-md text-navy group-hover:text-teal transition-colors duration-150">
                        {title}
                      </span>
                      <span className="block font-sans text-body-sm text-text-secondary">
                        {description}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — live booking widget */}
          <div>
            <BookingWidget />
          </div>
        </div>
      </div>
    </section>
  )
}
