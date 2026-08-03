import Link from 'next/link'
import { Leaf, Users, Layers } from 'lucide-react'

const stories = [
  {
    icon: Leaf,
    title: 'Solidarity made practical',
    subtitle: 'Zaytoun CIC',
    description:
      'When people wanted a practical way to stand with Palestine, we built one. Zaytoun turned solidarity into trade, connection and sustainable livelihoods for farming families.',
    href: 'https://www.zaytoun.uk',
    external: true,
  },
  {
    icon: Users,
    title: 'Participation made practical',
    subtitle: 'Diversity and Ability',
    description:
      'I built a disabled-led social enterprise that proved lived experience could drive system change. Over a decade, we supported more than 250,000 people and 200 organisations.',
    href: '/about',
    external: false,
  },
  {
    icon: Layers,
    title: 'Inclusion made infrastructure',
    subtitle: 'Calling All Minds & AXS',
    description:
      'I now lead Calling All Minds, building practical tools (AXS Passport, AXS Toolbar and AXS Audit) that help organisations move from reacting to expecting difference.',
    href: '/calling-all-minds',
    external: false,
  },
]

export function WhatIWorkOn() {
  return (
    <section
      className="section-py bg-cream"
      aria-labelledby="lifes-work-heading"
    >
      <div className="container-content">
        <div className="max-w-3xl mb-10">
          <p className="section-label mb-3">A life spent building participation</p>
          <h2
            id="lifes-work-heading"
            className="font-serif text-display-lg text-navy text-balance mb-4"
          >
            Who is prevented from participating, and how do we change the conditions around them?
          </h2>
          <p className="font-sans text-body-lg text-text-secondary max-w-prose-wide">
            That question has shaped everything I have built. From Palestinian fair trade to disability justice to workplace accessibility, the thread is always the same: turn values into structures people can actually use.
          </p>
        </div>

        <ul
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          role="list"
        >
          {stories.map(({ icon: Icon, title, subtitle, description, href, external }) => (
            <li key={title}>
              <Link
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group block p-6 rounded-xl border border-border-subtle bg-white hover:border-teal/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 transition-all duration-200 h-full"
              >
                <div
                  className="w-10 h-10 rounded-full bg-teal-lighter flex items-center justify-center mb-4"
                  aria-hidden="true"
                >
                  <Icon size={19} className="text-teal" />
                </div>
                <h3 className="font-serif font-bold text-display-sm text-navy mb-1 group-hover:text-teal transition-colors duration-150">
                  {title}
                </h3>
                <p className="font-sans text-body-sm text-teal font-medium mb-3">
                  {subtitle}
                </p>
                <p className="font-sans text-body-sm text-text-secondary leading-relaxed">
                  {description}
                </p>
                {external && <span className="sr-only"> (opens in new tab)</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
