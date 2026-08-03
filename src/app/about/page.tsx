import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About | Atif Choudhury: Social Entrepreneur, Speaker & Adviser',
  description:
    'From Palestinian fair trade to disability justice to workplace accessibility: three decades of building fairer systems. Social entrepreneur, speaker and adviser.',
  alternates: { canonical: 'https://atifchoudhury.com/about' },
  openGraph: {
    title: 'About Atif Choudhury | Social Entrepreneur, Speaker & Adviser',
    description: 'From Palestinian fair trade to disability justice to workplace accessibility: three decades of building fairer systems.',
    url: 'https://atifchoudhury.com/about',
  },
}

const advisoryRoles = [
  { org: 'WHO Rapid Assistive Technologies Board', role: 'Adviser' },
  { org: 'NHS England ADHD Taskforce', role: 'Lead Voice' },
  { org: 'Disability Rights UK', role: 'Former Trustee & Board Member (2019–2025)' },
  { org: 'Neurodiversity in Business', role: 'Advisory Board Member' },
  { org: 'Shaw Trust Disability Power 100', role: 'Judge' },
  { org: 'War on Want', role: 'Former Board Member' },
]

const awards = [
  { title: 'Honorary Doctorate, to be conferred by SOAS', year: 'September 2026' },
  { title: 'Diversity Power List', year: '2025/26' },
  { title: 'Disability Power 100', year: '2025' },
  { title: 'Inspirational D&I Leaders List', year: '2024' },
  { title: 'National Diversity Awards, Finalist', year: '2023' },
  { title: 'Global Equality and Diversity Award', year: '2018' },
  { title: 'ADSHE Assistive Technology Good Practice Award', year: '' },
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
                A builder of fairer systems
                <span className="text-white/60" aria-hidden="true">.</span>
              </h1>
              <p className="font-sans text-body-lg text-white/75 max-w-prose-wide">
                Across Palestinian fair trade, disability justice, social enterprise, technology and workplace change, I turn values into practical structures that widen participation.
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

      {/* Part 1: What I learned to notice */}
      <div className="section-py bg-cream">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Story heading is inside the content column below */}
            <div className="lg:col-span-2 space-y-5">
              <h2 id="story-heading" className="font-serif text-display-md text-navy">
                What I learned to notice
              </h2>
              <p className="font-sans text-body-lg text-text-secondary">
                I grew up on Thamesmead, one of London&apos;s largest council estates, as the child of Bengali immigrants. I am dyslexic and have <abbr title="Attention Deficit Hyperactivity Disorder">ADHD</abbr>. I spent time in foster care. None of that is the point. The point is what it taught me to see.
              </p>
              <p className="font-sans text-body-lg text-text-secondary font-medium text-navy">
                My childhood taught me to see what systems often miss: the possibility in people pushed to the edges. That insight has shaped my life&apos;s work, turning solidarity into enterprise, inclusion into infrastructure and good intentions into practical change.
              </p>
              <p className="font-sans text-body-lg text-text-secondary">
                The question that connects everything I have built is simple: who is prevented from participating, what creates those barriers, and how do we change the conditions around them?
              </p>
            </div>

            {/* Sidebar, quick facts */}
            <aside aria-label="Key facts about Atif Choudhury">
              <div className="bg-white rounded-2xl border border-border-subtle p-6 space-y-5 sticky top-24">
                <h3 className="font-serif font-bold text-display-sm text-navy">Key facts</h3>
                <dl className="space-y-4">
                  {[
                    { term: 'Based in', detail: 'Brighton, working across London and globally' },
                    { term: 'Available for', detail: 'Keynotes, advisory, partnerships, media' },
                    { term: 'Lived experience', detail: 'Dyslexia, ADHD, foster care' },
                    { term: 'Heritage', detail: 'British Bangladeshi' },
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
      </div>

      {/* Part 2: Solidarity made practical, Zaytoun */}
      <section className="section-py bg-white" aria-labelledby="zaytoun-heading">
        <div className="container-content max-w-3xl">
          <h2 id="zaytoun-heading" className="font-serif text-display-md text-navy mb-6">
            Solidarity made practical
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-4">
            When people wanted a practical way to stand with Palestine, we built one. In 2004, I co-founded Zaytoun, the world&apos;s first Fairtrade Palestinian olive oil social enterprise. We turned solidarity into trade, connection and sustainable livelihoods for farming families.
          </p>
          <p className="font-sans text-body-lg text-text-secondary mb-4">
            Zaytoun proved that values could become commerce without losing their meaning. It won Consumer Facing Social Enterprise of the Year in 2025 and continues to support hundreds of Palestinian producers.
          </p>
          <a
            href="https://www.zaytoun.uk/our-story"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-text inline-flex"
          >
            Read Zaytoun&apos;s story
            <ArrowRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </section>

      {/* Part 3: Participation made practical, D&A */}
      <section className="section-py bg-cream" aria-labelledby="da-heading">
        <div className="container-content max-w-3xl">
          <h2 id="da-heading" className="font-serif text-display-md text-navy mb-6">
            Participation made practical
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-4">
            I founded Diversity and Ability, a disabled-led social enterprise that proved lived experience could drive system change. Over fourteen years, we supported more than 250,000 individuals and worked with over 200 organisations on digital inclusion, workplace accessibility and social equity.
          </p>
          <p className="font-sans text-body-lg text-text-secondary">
            D&amp;A showed that participation is not a favour to be granted. It is a design question. If you build the right structures, people do not need to fight their way in.
          </p>
        </div>
      </section>

      {/* Part 4: Inclusion made infrastructure, CAM & AXS */}
      <section className="section-py bg-white" aria-labelledby="cam-heading">
        <div className="container-content max-w-3xl">
          <h2 id="cam-heading" className="font-serif text-display-md text-navy mb-6">
            Inclusion made infrastructure
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-4">
            Today I lead Calling All Minds as <abbr title="Chief Executive Officer">CEO</abbr>. We build practical tools that help organisations move from reacting to expecting difference. The Anticipatory Welcome is not a slogan; it is a design principle backed by technology.
          </p>
          <p className="font-sans text-body-lg text-text-secondary mb-4">
            <abbr title="Accessibility">AXS</abbr> Passport removes barriers before they become problems. <abbr title="Accessibility">AXS</abbr> Toolbar makes digital content accessible across reading, language, focus and comprehension. <abbr title="Accessibility">AXS</abbr> Audit identifies and repairs barriers at source, with reporting and accountability.
          </p>
          <Link href="/calling-all-minds" className="btn-text inline-flex">
            Learn about Calling All Minds
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Part 5: The work now */}
      <section className="section-py bg-cream" aria-labelledby="now-heading">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 id="now-heading" className="font-serif text-display-md text-navy mb-6">
                The work now
              </h2>
              <p className="font-sans text-body-lg text-text-secondary mb-6">
                I speak to audiences around the world about systems change, social enterprise, neuroinclusion, disability justice, race, poverty and the future of work. I advise leaders who want to move beyond intention. I co-host a podcast with Pasha Marlowe exploring neuroinclusion across cultures and continents.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/speaking" className="btn-primary">
                  View speaking topics
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/book" className="btn-secondary">
                  Arrange a call
                </Link>
              </div>
            </div>

            {/* Advisory roles */}
            <div>
              <h3 className="font-serif font-bold text-display-sm text-navy mb-4">
                Advisory &amp; board roles
              </h3>
              <ul className="space-y-2" role="list">
                {advisoryRoles.map(({ org, role }) => (
                  <li
                    key={org}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg border border-border-subtle"
                  >
                    <div
                      className="flex-shrink-0 w-2 h-2 rounded-full bg-teal mt-2"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-sans font-semibold text-body-sm text-navy">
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
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-py bg-white" aria-labelledby="awards-heading">
        <div className="container-content max-w-3xl">
          <h2 id="awards-heading" className="font-serif text-display-md text-navy mb-8">
            Awards &amp; recognition
          </h2>
          <ul className="space-y-3" role="list">
            {awards.map(({ title, year }) => (
              <li
                key={title}
                className="flex items-start justify-between gap-3 p-4 bg-cream rounded-xl border border-border-subtle"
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
      </section>
    </>
  )
}
