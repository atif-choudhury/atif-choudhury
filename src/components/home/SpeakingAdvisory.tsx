import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Mic, Compass, Handshake, Radio, ArrowRight } from 'lucide-react'

const routes = [
  {
    icon: Mic,
    title: 'Speaking',
    description: 'Keynotes, panels, workshops and fireside conversations for conferences and leadership events.',
  },
  {
    icon: Compass,
    title: 'Strategic advisory',
    description: 'Working with leaders on inclusion strategy, systems design and organisational change.',
  },
  {
    icon: Handshake,
    title: 'Partnerships',
    description: 'Collaborations with organisations building fairer systems across work, technology and public life.',
  },
  {
    icon: Radio,
    title: 'Media and commentary',
    description: 'Connecting disability, work, race, poverty, technology, social enterprise and public policy.',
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
          {/* Left, text */}
          <div>
            <p className="section-label mb-3">What I help leaders do</p>
            <h2
              id="speaking-advisory-heading"
              className="font-serif text-display-lg text-navy mb-5"
            >
              Turn values into practical{' '}
              <span className="text-teal">change</span>.
            </h2>
            <p className="font-sans text-body-lg text-text-secondary mb-8 max-w-prose-wide">
              I work with leaders, organisations and movements who want to move beyond intention. Whether that is a keynote that shifts a room, a strategy that reshapes a system, or a partnership that builds something lasting.
            </p>

            {/* Four routes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8" role="list">
              {routes.map(({ icon: Icon, title, description }) => (
                <li key={title}>
                  <div className="flex items-start gap-3 p-4 rounded-xl border border-border-subtle bg-white">
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-full bg-teal-lighter flex items-center justify-center mt-0.5"
                      aria-hidden="true"
                    >
                      <Icon size={17} className="text-teal" />
                    </div>
                    <div>
                      <span className="block font-sans font-semibold text-body-sm text-navy">
                        {title}
                      </span>
                      <span className="block font-sans text-body-sm text-text-secondary leading-relaxed">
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

          {/* Right, Atif photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="hidden xs:block relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px]">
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
