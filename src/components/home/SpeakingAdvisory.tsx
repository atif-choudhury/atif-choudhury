import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Mic, Users, ArrowRight } from 'lucide-react'

const engagements = [
  {
    icon: Calendar,
    title: 'Arrange a call',
    description: 'Schedule a conversation',
  },
  {
    icon: Mic,
    title: 'Invite Atif to speak',
    description: 'Conferences, events and panel discussions',
  },
  {
    icon: Users,
    title: 'Discuss advisory support',
    description: 'Strategy, systems change and product guidance',
  },
]

export function SpeakingAdvisory() {
  return (
    <section
      className="section-py bg-cream"
      aria-labelledby="speaking-advisory-heading"
    >
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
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
            <ul className="space-y-3 mb-8" role="list">
              {engagements.map(({ icon: Icon, title, description }) => (
                <li key={title}>
                  <div className="flex items-center gap-4 p-4 rounded-xl border border-border-subtle bg-white">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-lighter flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <Icon size={18} className="text-teal" />
                    </div>
                    <div>
                      <span className="block font-sans font-semibold text-body-md text-navy">
                        {title}
                      </span>
                      <span className="block font-sans text-body-sm text-text-secondary">
                        {description}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/book" className="btn-primary inline-flex">
              <Calendar size={17} aria-hidden="true" />
              Arrange a call
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Right — Atif photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px]">
              <Image
                src="/images/atif-choudhury-un.webp"
                alt="Atif Choudhury speaking at the United Nations"
                fill
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 440px"
                className="object-cover object-top rounded-2xl shadow-card"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
