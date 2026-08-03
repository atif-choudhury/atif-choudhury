import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Shield, Wrench, ClipboardList, Users, BookOpen, Headphones } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Calling All Minds | Atif Choudhury\'s Social Enterprise',
  description:
    "Calling All Minds is Atif Choudhury's neuro-inclusion social enterprise. Specialist training, 1-2-1 support & accessibility technology: AXS Passport, AXS Toolbar, AXS Audit.",
  alternates: { canonical: 'https://atifchoudhury.com/calling-all-minds' },
  openGraph: {
    title: 'Calling All Minds | Atif Choudhury',
    description: 'Where inclusive practice, assistive technology and intelligent systems come together.',
    url: 'https://atifchoudhury.com/calling-all-minds',
  },
}

const axsProducts = [
  {
    icon: Shield,
    title: 'AXS Passport',
    tagline: 'Barrier-first workplace infrastructure',
    description:
      'A barrier-first approach to workplace adjustments. AXS Passport captures what people need and removes barriers before they become problems, without requiring repeated disclosure or justification.',
    href: 'https://axspassport.com',
    cta: 'Learn about AXS Passport',
  },
  {
    icon: Wrench,
    title: 'AXS Toolbar',
    tagline: 'Accessibility across reading, language, focus and comprehension',
    description:
      'An accessibility layer that can be added to any website, giving users control over how they experience digital content, across reading, language, focus, comprehension and navigation.',
    href: 'https://callingallminds.com/axs-toolbar',
    cta: 'Explore AXS Toolbar',
  },
  {
    icon: ClipboardList,
    title: 'AXS Audit',
    tagline: 'Identifying and repairing barriers at source',
    description:
      'Identifies and repairs accessibility barriers at source, with AI-powered remediation, reporting and accountability. Goes beyond WCAG compliance to address real barriers for real people.',
    href: 'https://callingallminds.com/axs-audit',
    cta: 'Explore AXS Audit',
  },
]

const camServices = [
  {
    icon: BookOpen,
    title: 'Specialist training',
    description: 'Tailored training programmes on neurodiversity, accessibility, and inclusive practice for organisations of all sizes.',
  },
  {
    icon: Users,
    title: '1-2-1 support',
    description: 'Individual support for disabled and neurodivergent people in the workplace, helping them access the tools and adjustments they need.',
  },
  {
    icon: Headphones,
    title: 'Accessibility technology',
    description: 'The AXS suite of products (Passport, Toolbar and Audit), making accessibility practical, scalable and intelligent.',
  },
]

const impactStats = [
  { value: '250,000+', label: 'individuals supported (across Atif\'s career)' },
  { value: '200+', label: 'organisations worked with (across Atif\'s career)' },
  { value: '30+', label: 'years of combined experience' },
  { value: '3', label: 'AXS technology products' },
]

export default function CallingAllMindsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy text-white section-py"
        aria-labelledby="cam-heading"
      >
        <div className="container-content max-w-4xl">
          <p className="section-label text-white/60 mb-3">Current work</p>
          <h1
            id="cam-heading"
            className="font-serif text-display-xl text-white mb-5 text-balance"
          >
            Calling All Minds
            <span className="text-white/60" aria-hidden="true">.</span>
          </h1>
          <p className="font-sans text-body-lg text-white/75 mb-8 max-w-prose-wide">
            Where inclusive practice, assistive technology and intelligent systems come together
            to help organisations remove barriers and support people more effectively.
          </p>
          <a
            href="https://callingallminds.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit Calling All Minds
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* About CAM */}
      <section className="section-py bg-cream" aria-labelledby="about-cam-heading">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              {/* CAM logo block */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-teal flex items-center justify-center">
                  <span className="font-serif font-black text-white text-xl leading-none" aria-hidden="true">
                    CAM
                  </span>
                </div>
                <div>
                  <span className="block font-serif font-bold text-display-sm text-navy">
                    Calling All Minds
                  </span>
                  <span className="block font-sans text-body-sm text-text-secondary">
                    Neuro-inclusion social enterprise
                  </span>
                </div>
              </div>

              <h2 id="about-cam-heading" className="font-serif text-display-md text-navy mb-4">
                What we do
              </h2>
              <div className="space-y-4">
                <p className="font-sans text-body-lg text-text-secondary">
                  Calling All Minds is a neuro-inclusion social enterprise led by
                  Atif Choudhury as CEO. We work with organisations to build genuinely inclusive
                  environments where disabled and neurodivergent people can participate fully
                  and contribute at their best.
                </p>
                <p className="font-sans text-body-lg text-text-secondary">
                  Our work combines specialist training and 1-2-1 support with a suite of
                  accessibility technology products (the AXS platform) that makes inclusion
                  practical, scalable, and intelligent.
                </p>
              </div>
            </div>

            {/* Impact stats */}
            <div>
              <h3 className="font-serif font-bold text-display-sm text-navy mb-5">
                Impact at a glance
              </h3>
              <ul className="grid grid-cols-2 gap-4" role="list">
                {impactStats.map(({ value, label }) => (
                  <li
                    key={label}
                    className="bg-white rounded-xl border border-border-subtle p-5 text-center"
                  >
                    <span className="block font-serif font-bold text-display-lg text-teal mb-1">
                      {value}
                    </span>
                    <span className="block font-sans text-body-sm text-text-secondary">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-py bg-white" aria-labelledby="services-heading">
        <div className="container-content">
          <p className="section-label mb-3">Services</p>
          <h2 id="services-heading" className="font-serif text-display-md text-navy mb-8">
            How Calling All Minds works
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {camServices.map(({ icon: Icon, title, description }) => (
              <li key={title} className="card p-6">
                <div
                  className="w-11 h-11 rounded-xl bg-teal-lighter flex items-center justify-center mb-4"
                  aria-hidden="true"
                >
                  <Icon size={21} className="text-teal" />
                </div>
                <h3 className="font-serif font-bold text-display-sm text-navy mb-2">{title}</h3>
                <p className="font-sans text-body-md text-text-secondary">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AXS Products */}
      <section className="section-py bg-cream" aria-labelledby="axs-heading">
        <div className="container-content">
          <p className="section-label mb-3">Technology</p>
          <h2 id="axs-heading" className="font-serif text-display-md text-navy mb-3">
            The AXS platform
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-8 max-w-prose-wide">
            Three products that make accessibility practical, scalable and intelligent, for
            individuals, organisations, and the web.
          </p>
          <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6" role="list">
            {axsProducts.map(({ icon: Icon, title, tagline, description, href, cta }) => (
              <li key={title}>
                <article className="card p-6 h-full flex flex-col">
                  <div
                    className="w-12 h-12 rounded-xl bg-teal-lighter flex items-center justify-center mb-4"
                    aria-hidden="true"
                  >
                    <Icon size={22} className="text-teal" />
                  </div>
                  <h3 className="font-serif font-bold text-display-sm text-navy mb-1">{title}</h3>
                  <p className="font-sans font-semibold text-body-sm text-teal mb-3">{tagline}</p>
                  <p className="font-sans text-body-md text-text-secondary flex-1 mb-5">
                    {description}
                  </p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text"
                  >
                    {cta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-navy text-white" aria-labelledby="cam-cta-heading">
        <div className="container-content text-center max-w-2xl">
          <h2 id="cam-cta-heading" className="font-serif text-display-md text-white mb-4">
            Work with Calling All Minds
          </h2>
          <p className="font-sans text-body-lg text-white/75 mb-8">
            Whether you need training, technology, or strategic advisory support, Calling All
            Minds can help your organisation build genuine inclusion.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://callingallminds.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit Calling All Minds
              <ArrowRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-sans font-semibold text-body-sm bg-transparent text-white border-2 border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy transition-colors duration-150"
            >
              Arrange a call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
