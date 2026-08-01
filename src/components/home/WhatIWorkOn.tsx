import Link from 'next/link'
import { Smartphone, Brain, Building2, Sprout } from 'lucide-react'

const pillars = [
  {
    icon: Smartphone,
    title: 'Inclusive technology',
    description:
      'How assistive and adaptive tools can remove friction and unlock participation for disabled and neurodivergent people.',
    href: '/speaking#inclusive-technology',
  },
  {
    icon: Brain,
    title: 'Neurodiversity at work',
    description:
      'Moving beyond awareness towards better systems, better decisions and better outcomes for neurodivergent employees.',
    href: '/speaking#neurodiversity-at-work',
  },
  {
    icon: Building2,
    title: 'Accessibility as infrastructure',
    description:
      'Treating accessibility as a design principle, not an afterthought or a box to be ticked.',
    href: '/speaking#accessibility-as-infrastructure',
  },
  {
    icon: Sprout,
    title: 'Social enterprise & systems change',
    description:
      'Building models that are practical, ethical and commercially sustainable — creating lasting change.',
    href: '/speaking#social-enterprise',
  },
]

export function WhatIWorkOn() {
  return (
    <section
      className="section-py bg-cream"
      aria-labelledby="what-i-work-on-heading"
    >
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left — headline */}
          <div className="lg:col-span-2">
            <p className="section-label mb-3">What I work on</p>
            <h2
              id="what-i-work-on-heading"
              className="font-serif text-display-lg text-navy text-balance"
            >
              Building more inclusive systems that work{' '}
              <span className="relative">
                for everyone
                <span
                  className="absolute -bottom-1 left-0 w-12 h-0.5 bg-teal"
                  aria-hidden="true"
                />
              </span>
              .
            </h2>
          </div>

          {/* Right — pillars grid */}
          <div className="lg:col-span-3">
            <ul
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              role="list"
            >
              {pillars.map(({ icon: Icon, title, description, href }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="group block p-5 rounded-xl border border-border-subtle bg-white hover:border-teal/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 transition-all duration-200"
                  >
                    <div
                      className="w-10 h-10 rounded-full bg-teal-lighter flex items-center justify-center mb-4"
                      aria-hidden="true"
                    >
                      <Icon size={19} className="text-teal" />
                    </div>
                    <h3 className="font-serif font-bold text-display-sm text-navy mb-2 group-hover:text-teal transition-colors duration-150">
                      {title}
                    </h3>
                    <p className="font-sans text-body-sm text-text-secondary leading-relaxed">
                      {description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
