import type { Metadata } from 'next'
import { ContactForm } from './ContactForm'
import { Mail } from 'lucide-react'

function LinkedInIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function XIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Arrange a Call: Contact Atif',
  description:
    'Arrange a call with Atif Choudhury for speaking engagements, advisory support, media enquiries, or partnerships. Available globally for keynotes, workshops, and strategic conversations.',
  alternates: { canonical: 'https://atifchoudhury.com/contact' },
  openGraph: {
    title: 'Arrange a Call: Atif Choudhury',
    description: 'Get in touch for speaking, advisory, media, or partnership enquiries.',
    url: 'https://atifchoudhury.com/contact',
  },
}

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'Atif\'s diary fills quickly, particularly for keynotes and workshops. We recommend getting in touch at least 6–8 weeks before your event, and ideally 3–6 months for major conferences.',
  },
  {
    q: 'Does Atif speak internationally?',
    a: 'Yes. Atif speaks globally, both in-person and virtually. Recent engagements have included Dubai, Wales, and across the UK. Travel costs are discussed as part of the booking process.',
  },
  {
    q: 'Can topics be customised?',
    a: 'Absolutely. Atif tailors every engagement to the audience, context, and objectives. Share as much detail as possible about your organisation and what you\'re hoping to achieve.',
  },
  {
    q: 'What formats are available?',
    a: 'Keynote (30–90 min), workshop (half-day or full-day), panel discussion, fireside conversation, executive briefing, and ongoing advisory retainer. All available in-person or virtually.',
  },
  {
    q: 'How does the advisory work?',
    a: 'Advisory engagements range from one-off strategic conversations to ongoing retainer relationships. These are scoped individually based on your organisation\'s needs.',
  },
  {
    q: 'Who should I contact for media enquiries?',
    a: 'Use the form below and select "Media enquiry", or email atif@callingallminds.com directly. Please include your publication, deadline, and the topic you\'d like to discuss.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy text-white section-py-sm"
        aria-labelledby="contact-heading"
      >
        <div className="container-content max-w-3xl">
          <p className="section-label text-white/60 mb-3">Get in touch</p>
          <h1
            id="contact-heading"
            className="font-serif text-display-xl text-white mb-4 text-balance"
          >
            Arrange a call.
          </h1>
          <p className="font-sans text-body-lg text-white/75 max-w-prose-wide">
            For speaking engagements, advisory conversations, media enquiries, or partnerships.
            Fill in the form below and Atif&apos;s team will be in touch within two working days.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section-py bg-cream">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Form, takes 2 columns */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <aside aria-label="Contact information and alternatives">
              <div className="space-y-6 sticky top-24">
                {/* Direct contact */}
                <div className="bg-white rounded-2xl border border-border-subtle p-6">
                  <h2 className="font-serif font-bold text-display-sm text-navy mb-4">
                    Direct contact
                  </h2>
                  <ul className="space-y-3" role="list">
                    <li>
                      <a
                        href="mailto:atif@callingallminds.com"
                        className="flex items-center gap-3 text-text-secondary hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded transition-colors duration-150"
                      >
                        <Mail size={17} className="text-teal flex-shrink-0" aria-hidden="true" />
                        <span className="font-sans text-body-sm">atif@callingallminds.com</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://uk.linkedin.com/in/atif-choudhury"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-text-secondary hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded transition-colors duration-150"
                      >
                        <LinkedInIcon size={17} />
                        <span className="font-sans text-body-sm">LinkedIn</span>
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://x.com/AtifChoudhury"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-text-secondary hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded transition-colors duration-150"
                      >
                        <XIcon size={17} />
                        <span className="font-sans text-body-sm">@AtifChoudhury</span>
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Speaker bureaus */}
                <div className="bg-white rounded-2xl border border-border-subtle p-6">
                  <h2 className="font-serif font-bold text-display-sm text-navy mb-3">
                    Speaker bureaus
                  </h2>
                  <p className="font-sans text-body-sm text-text-secondary mb-3">
                    Atif is also represented by:
                  </p>
                  <ul className="space-y-2" role="list">
                    <li>
                      <a
                        href="https://champions-speakers.co.uk/speaker-agent/atif-choudhury"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1 rounded"
                      >
                        Champions Speakers
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://diversity-inclusion-speakers.com/speaker/atif-choudhury/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1 rounded"
                      >
                        Diversity &amp; Inclusion Speakers
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Response time */}
                <div className="bg-teal-lighter rounded-2xl border border-teal/20 p-5">
                  <p className="font-sans font-semibold text-body-sm text-teal mb-1">
                    Response time
                  </p>
                  <p className="font-sans text-body-sm text-text-secondary">
                    Atif&apos;s team responds to all enquiries within two working days. For urgent
                    requests, please email directly.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-white" aria-labelledby="faq-heading">
        <div className="container-content max-w-3xl">
          <h2 id="faq-heading" className="font-serif text-display-md text-navy mb-8">
            Frequently asked questions
          </h2>
          <dl className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div
                key={q}
                className="border border-border-subtle rounded-xl overflow-hidden"
              >
                <dt className="p-5 bg-cream">
                  <span className="font-sans font-semibold text-body-md text-navy">{q}</span>
                </dt>
                <dd className="p-5 bg-white">
                  <p className="font-sans text-body-md text-text-secondary">{a}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
