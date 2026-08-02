import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, Briefcase, Users, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About | Atif Choudhury — Speaker, Advisor & Social Entrepreneur',
  description:
    'Three decades driving systemic change. Social entrepreneur, keynote speaker & advisor with lived experience of neurodiversity, disability rights, and inclusive technology.',
  alternates: { canonical: 'https://atifchoudhury.com/about' },
  openGraph: {
    title: 'About Atif Choudhury | Speaker, Advisor & Social Entrepreneur',
    description: 'Three decades driving systemic change in disability rights, neurodiversity, and inclusive technology.',
    url: 'https://atifchoudhury.com/about',
  },
}

const careerMilestones = [
  {
    org: 'Calling All Minds',
    role: 'CEO',
    period: 'Current',
    description:
      'Leading a neuro-inclusion social enterprise that brings together specialist training, 1-2-1 support, and accessibility technology. Products include AXS Passport, AXS Toolbar, and AXS Audit.',
    href: 'https://callingallminds.com',
    icon: Users,
  },
  {
    org: 'Zaytoun CiC',
    role: 'Co-founder & Board Member',
    period: '2004 – Present',
    description:
      "Co-founded the world's first Fairtrade Palestinian olive oil social enterprise, supporting hundreds of Palestinian farmers. Winner of Consumer Facing Social Enterprise of the Year (2025).",
    href: 'https://zaytoun.uk',
    icon: Globe,
  },
  {
    org: 'Diversity and Ability',
    role: 'Founder & former CEO',
    period: '14 years',
    description:
      'Built and led an organisation that supported over 250,000 individuals and worked with more than 200 organisations on digital inclusion, workplace accessibility, and social equity.',
    href: undefined,
    icon: Briefcase,
  },
]

const advisoryRoles = [
  { org: 'WHO Rapid Assistive Technologies Board', role: 'Advisor' },
  { org: 'NHS England ADHD Taskforce', role: 'Lead Voice' },
  { org: 'Disability Rights UK', role: 'Trustee & Board Member' },
  { org: 'Neurodiversity in Business', role: 'Advisory Board Member' },
  { org: 'Shaw Trust Disability Power 100', role: 'Judge' },
  { org: 'War on Want', role: 'Former Board Member' },
]

const awards = [
  { title: 'SOAS Honorary Doctorate', year: 'September 2026' },
  { title: 'Disability Power 100', year: '2025' },
  { title: 'Diversity Power List', year: '2025/26' },
  { title: 'Inspirational D&I Leaders List', year: '2024' },
  { title: 'National Diversity Awards — Finalist', year: '2023' },
  { title: 'Global Equality and Diversity Noon Award', year: '2018' },
  { title: 'ADSHE Assistive Technology Good Practice Award', year: '' },
  { title: 'National Diversity Awards — Shortlisted', year: '2019' },
  { title: 'National Diversity Awards — Nominated', year: '2012' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy text-white section-py"
        aria-labelledby="about-heading"
      >
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="section-label text-white/60 mb-3">About Atif</p>
              <h1
                id="about-heading"
                className="font-serif text-display-xl text-white mb-5 text-balance"
              >
                Three decades of driving systemic change
                <span className="text-white/60" aria-hidden="true">.</span>
              </h1>
              <p className="font-sans text-body-lg text-white/75 max-w-prose-wide">
                Social entrepreneur, keynote speaker, and advisor with lived experience of
                neurodiversity, growing up as a second-generation Bengali in Thamesmead, and
                building organisations that create lasting change.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-72 sm:w-80 sm:h-96">
                <Image
                  src="/images/atif-choudhury-headshot.webp"
                  alt="Atif Choudhury"
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, 320px"
                  className="object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="section-py bg-cream" aria-labelledby="biography-heading">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-2 space-y-5">
              <h2 id="biography-heading" className="font-serif text-display-md text-navy">
                The story so far
              </h2>
              <p className="font-sans text-body-lg text-text-secondary">
                Atif Choudhury grew up on Thamesmead — London&apos;s largest council estate in the
                1970s — as the child of Bengali immigrants. His early life was shaped by the
                intersection of race, class, and neurodivergence: he is dyslexic and has ADHD,
                experiences that would go on to define both his personal philosophy and his
                professional mission.
              </p>
              <p className="font-sans text-body-lg text-text-secondary">
                Over thirty years, Atif has built organisations, advised governments, and spoken
                to audiences around the world about what it truly means to design systems that
                work for everyone. His approach is grounded in lived experience, intersectional
                thinking, and a deep conviction that inclusion is not a compliance exercise — it
                is a design challenge.
              </p>
              <p className="font-sans text-body-lg text-text-secondary">
                He is the originator of{' '}
                <strong className="text-text-primary">The Anticipatory Welcome</strong> — a
                framework for designing inclusion before people arrive, rather than retrofitting
                it as an afterthought. This concept has been adopted by organisations across the
                NHS, Royal Navy, and international conference circuits.
              </p>
              <p className="font-sans text-body-lg text-text-secondary">
                Today, Atif leads Calling All Minds as CEO, co-chairs Zaytoun CiC, advises the
                WHO and NHS England, and is a former Trustee of Disability Rights UK (2019–2025). He is
                available for keynote speaking, executive workshops, strategic advisory
                conversations, and panel discussions globally.
              </p>
              <div className="pt-2">
                <Link href="/speaking" className="btn-primary">
                  View speaking topics
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Sidebar — quick facts */}
            <aside aria-label="Key facts about Atif Choudhury">
              <div className="bg-white rounded-2xl border border-border-subtle p-6 space-y-5 sticky top-24">
                <h3 className="font-serif font-bold text-display-sm text-navy">Key facts</h3>
                <dl className="space-y-4">
                  {[
                    { term: 'Based in', detail: 'Brighton, working across London and globally' },
                    { term: 'Available for', detail: 'Global keynotes, workshops, advisory' },
                    { term: 'Lived experience', detail: 'Dyslexia, ADHD' },
                    { term: 'Heritage', detail: 'Second-generation Bengali' },
                    { term: 'Languages', detail: 'English, Bengali' },
                    { term: 'Contact', detail: 'atif@callingallminds.com' },
                  ].map(({ term, detail }) => (
                    <div key={term}>
                      <dt className="font-sans font-semibold text-body-sm text-text-muted uppercase tracking-wider">
                        {term}
                      </dt>
                      <dd className="font-sans text-body-md text-text-primary mt-0.5">
                        {term === 'Contact' ? (
                          <a
                            href={`mailto:${detail}`}
                            className="text-teal hover:text-teal-dark underline underline-offset-2"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link href="/book" className="btn-primary w-full justify-center">
                  Arrange a call
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Career milestones */}
      <section className="section-py bg-white" aria-labelledby="career-heading">
        <div className="container-content">
          <h2 id="career-heading" className="font-serif text-display-md text-navy mb-10">
            Career milestones
          </h2>
          <ol className="space-y-6" aria-label="Career timeline">
            {careerMilestones.map(({ org, role, period, description, href, icon: Icon }) => (
              <li
                key={org}
                className="card p-6 flex flex-col sm:flex-row gap-5"
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-lighter flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon size={22} className="text-teal" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                    <h3 className="font-serif font-bold text-display-sm text-navy">{org}</h3>
                    <span className="font-sans text-body-sm text-text-muted">{period}</span>
                  </div>
                  <p className="font-sans font-semibold text-body-md text-teal mb-2">{role}</p>
                  <p className="font-sans text-body-md text-text-secondary">{description}</p>
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-text mt-3 inline-flex"
                    >
                      Visit {org}
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Advisory roles */}
      <section className="section-py bg-cream" aria-labelledby="advisory-heading">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 id="advisory-heading" className="font-serif text-display-md text-navy mb-6">
                Advisory &amp; board roles
              </h2>
              <ul className="space-y-3" role="list">
                {advisoryRoles.map(({ org, role }) => (
                  <li
                    key={org}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border-subtle"
                  >
                    <div
                      className="flex-shrink-0 w-2 h-2 rounded-full bg-teal mt-2"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-sans font-semibold text-body-md text-navy">
                        {org}
                      </span>
                      <span className="block font-sans text-body-sm text-text-secondary">
                        {role}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Awards */}
            <div>
              <h2 className="font-serif text-display-md text-navy mb-6">
                Awards &amp; recognition
              </h2>
              <ul className="space-y-3" role="list">
                {awards.map(({ title, year }) => (
                  <li
                    key={title}
                    className="flex items-start justify-between gap-3 p-4 bg-white rounded-xl border border-border-subtle"
                  >
                    <div className="flex items-start gap-3">
                      <Award
                        size={16}
                        className="text-teal flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="font-sans font-medium text-body-md text-navy">
                        {title}
                      </span>
                    </div>
                    {year && (
                      <span className="flex-shrink-0 font-sans text-body-sm text-text-muted">
                        {year}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-py bg-navy text-white" aria-labelledby="philosophy-heading">
        <div className="container-content max-w-3xl">
          <p className="section-label text-white/60 mb-3">Personal philosophy</p>
          <h2 id="philosophy-heading" className="font-serif text-display-md text-white mb-6">
            The Anticipatory Welcome
          </h2>
          <div className="space-y-4">
            <p className="font-sans text-body-lg text-white/80">
              Most organisations think about inclusion reactively — they wait until someone
              raises a need, then scramble to accommodate it. The Anticipatory Welcome inverts
              this. It asks: what if we designed our systems, spaces, and cultures to expect
              diversity from the outset?
            </p>
            <p className="font-sans text-body-lg text-white/80">
              This means building workplaces, products, and services that do not require
              disabled or neurodivergent people to repeatedly identify themselves, justify their
              needs, or navigate systems designed for someone else. It means treating
              accessibility as infrastructure — as fundamental as electricity or Wi-Fi.
            </p>
            <p className="font-sans text-body-lg text-white/80">
              Atif&apos;s approach to intersectionality recognises that disability, race, class,
              and gender are not separate issues. They compound and interact. Genuine inclusion
              must address this complexity — not flatten it.
            </p>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/speaking" className="btn-primary">
              Explore speaking topics
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/book" className="btn-outline-teal border-white text-white hover:bg-white hover:text-navy">
              Arrange a call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
