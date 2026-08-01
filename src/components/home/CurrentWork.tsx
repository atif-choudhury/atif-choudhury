import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, Wrench, ClipboardList } from 'lucide-react'

const axsProducts = [
  {
    icon: Shield,
    title: 'AXS Passport',
    description: 'Digital accessibility passporting',
    href: 'https://axspassport.com',
  },
  {
    icon: Wrench,
    title: 'AXS Toolbar',
    description: 'AI-powered accessibility overlay',
    href: 'https://callingallminds.com/axs-toolbar',
  },
  {
    icon: ClipboardList,
    title: 'AXS Audit',
    description: 'Accessibility auditing and reporting',
    href: 'https://callingallminds.com/axs-audit',
  },
]

export function CurrentWork() {
  return (
    <section
      className="section-py-sm bg-white border-t border-border-subtle"
      aria-labelledby="current-work-heading"
    >
      <div className="container-content">
        <p className="section-label mb-6">Current work</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left — CAM brand block */}
          <div>
            {/* CAM Logo placeholder */}
            <div className="mb-5">
              <Link
                href="https://callingallminds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded"
                aria-label="Visit Calling All Minds website"
              >
                <div className="w-14 h-14 rounded-xl bg-teal flex items-center justify-center">
                  <span
                    className="font-serif font-black text-white text-lg leading-none"
                    aria-hidden="true"
                  >
                    CAM
                  </span>
                </div>
                <span className="font-serif font-bold text-display-sm text-navy">
                  Calling All Minds
                </span>
              </Link>
            </div>

            <h2
              id="current-work-heading"
              className="font-sans text-body-lg text-text-secondary mb-4 max-w-prose-wide"
            >
              <strong className="text-text-primary">
                Where inclusive practice, assistive technology and intelligent systems
              </strong>{' '}
              come together to help organisations remove barriers and support people more
              effectively.
            </h2>

            <Link
              href="https://callingallminds.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text"
            >
              Visit Calling All Minds
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Right — AXS product cards */}
          <div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="list">
              {axsProducts.map(({ icon: Icon, title, description, href }) => (
                <li key={title}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-5 rounded-xl border border-border-subtle bg-cream hover:border-teal/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 transition-all duration-200 h-full"
                  >
                    <div
                      className="w-9 h-9 rounded-lg bg-teal-lighter flex items-center justify-center mb-3"
                      aria-hidden="true"
                    >
                      <Icon size={17} className="text-teal" />
                    </div>
                    <span className="block font-sans font-semibold text-body-sm text-navy group-hover:text-teal transition-colors duration-150 mb-1">
                      {title}
                    </span>
                    <span className="block font-sans text-body-sm text-text-secondary">
                      {description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
