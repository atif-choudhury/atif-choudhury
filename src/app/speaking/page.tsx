import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Brain, Building2, Globe, Users, Layers, Mic,
  ArrowRight, Quote, CheckCircle2
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Speaking — Keynotes, Workshops & Advisory',
  description:
    'Atif Choudhury speaks on neurodiversity, The Anticipatory Welcome, accessibility as infrastructure, anti-racism, intersectionality, and inclusion beyond the Western lens. Available globally for keynotes, workshops, and panels.',
  alternates: { canonical: 'https://atifchoudhury.com/speaking' },
  openGraph: {
    title: 'Speaking — Atif Choudhury',
    description: 'Keynotes, workshops, and advisory conversations on inclusion, neurodiversity, and systems change.',
    url: 'https://atifchoudhury.com/speaking',
  },
}

const speakingTopics = [
  {
    id: 'neurodiversity-inclusion',
    icon: Brain,
    title: 'Neurodiversity Inclusion',
    description:
      'Moving beyond awareness campaigns to build workplaces where neurodivergent people can genuinely thrive. Atif draws on lived experience and three decades of practice to challenge assumptions and offer practical frameworks.',
    outcomes: [
      'Understand the business case for neurodiversity inclusion',
      'Identify systemic barriers in hiring, management, and culture',
      'Practical tools for creating neuroinclusive environments',
    ],
    audience: 'HR leaders, D&I teams, senior leadership, all-staff',
    formats: ['Keynote', 'Workshop', 'Panel', 'Fireside conversation'],
  },
  {
    id: 'anticipatory-welcome',
    icon: Users,
    title: 'The Anticipatory Welcome',
    description:
      "Atif's original framework for designing inclusion before people arrive — not retrofitting it as an afterthought. This talk challenges organisations to rethink how they design systems, spaces, and cultures.",
    outcomes: [
      'Understand the difference between reactive and anticipatory inclusion',
      'Apply the Anticipatory Welcome framework to your organisation',
      'Build systems that expect and celebrate diversity',
    ],
    audience: 'Leadership teams, conference audiences, HR professionals',
    formats: ['Keynote', 'Workshop', 'Masterclass'],
  },
  {
    id: 'anti-racism',
    icon: Layers,
    title: 'Anti-Racism Training',
    description:
      'A practical, intersectional approach to anti-racism that goes beyond awareness to build the skills, systems, and culture needed for genuine change. Grounded in Atif\'s own experience as a second-generation Bengali.',
    outcomes: [
      'Move from awareness to action on race equity',
      'Understand intersectionality in practice',
      'Build anti-racist policies and processes',
    ],
    audience: 'Leadership teams, HR, all-staff, education sector',
    formats: ['Workshop', 'Training programme', 'Keynote'],
  },
  {
    id: 'intersectionality',
    icon: Globe,
    title: 'Intersectionality',
    description:
      'How race, disability, class, and gender intersect — and why organisations that ignore this complexity will always fall short on inclusion. A nuanced, evidence-based exploration with practical implications.',
    outcomes: [
      'Understand intersectionality beyond theory',
      'Identify where single-axis approaches fail',
      'Design more effective inclusion strategies',
    ],
    audience: 'D&I professionals, policy makers, academic institutions',
    formats: ['Keynote', 'Panel', 'Workshop', 'Academic lecture'],
  },
  {
    id: 'beyond-labels',
    icon: Mic,
    title: 'Beyond Labels',
    description:
      'Challenging the tendency to reduce people to their diagnoses, identities, or categories. This talk explores what it means to see the whole person — and why this matters for inclusion, management, and leadership.',
    outcomes: [
      'Rethink how organisations categorise and support people',
      'Build cultures of genuine belonging',
      'Practical approaches to person-centred inclusion',
    ],
    audience: 'Leadership, management, HR, education, healthcare',
    formats: ['Keynote', 'Workshop', 'Panel'],
  },
  {
    id: 'inclusion-beyond-western-lens',
    icon: Building2,
    title: 'Inclusion Beyond the Western Lens',
    description:
      'Most inclusion frameworks are built on Western, English-language assumptions. Atif challenges this, drawing on his work across cultures and his experience with Palestinian fair trade to offer a genuinely global perspective.',
    outcomes: [
      'Understand the cultural limitations of mainstream inclusion models',
      'Build more globally relevant inclusion strategies',
      'Learn from non-Western approaches to community and belonging',
    ],
    audience: 'Global organisations, international conferences, policy makers',
    formats: ['Keynote', 'Panel', 'Advisory conversation'],
  },
]

const engagementFormats = [
  { title: 'Keynote Speaking', description: 'In-person and virtual, global. 30–90 minutes.' },
  { title: 'Executive & Leadership Workshops', description: 'Half-day or full-day, tailored to your organisation.' },
  { title: 'Strategic Inclusion Consultancy', description: 'Ongoing advisory relationships and project-based work.' },
  { title: 'Panel Discussions & Fireside Conversations', description: 'Moderated or open format, in-person or virtual.' },
  { title: 'Mentorship & Thought Leadership', description: 'Individual or group mentorship for D&I practitioners.' },
]

const testimonials = [
  {
    id: 'cat',
    quote:
      "Atif's keynote was the most impactful session we've had in years. He challenged us to think differently about inclusion — not as a programme, but as a way of being. The room was genuinely moved.",
    author: 'Cat Lomelino',
    role: 'Head of Diversity & Inclusion',
    org: 'Royal Navy',
  },
  {
    id: 'katie',
    quote:
      "We brought Atif in for a leadership workshop and the feedback was extraordinary. He has a rare ability to make complex ideas feel both urgent and achievable. Our team left with real tools for change.",
    author: 'Katie Nurcombe',
    role: 'Director',
    org: 'Coast to Capital',
  },
  {
    id: 'sasha',
    quote:
      "Atif spoke at our annual conference and set the tone for everything that followed. His lived experience combined with his strategic thinking makes him unlike any other speaker in this space.",
    author: 'Sasha Dixon',
    role: 'Chief Executive',
    org: 'Extra Care',
  },
]

const notableEngagements = [
  'United Nations', 'World Intellectual Property Organization (WIPO)', 'NHS England',
  'Royal Navy', 'Welsh Parliament / Senedd', 'Social Enterprise UK',
  'Health & Wellbeing @ Work (NEC Birmingham, 2026)', 'International Neurodiversity Conference (Dubai, 2026)',
  'Social Enterprise World Forum (2023)', 'Global ADHD Conference (2024)',
  'Neurodiversity Pride Day (2025)', 'Neurodiversity in Business',
  'Chinese Autism (Welsh Parliament)', 'EY Accessibility',
]

export default function SpeakingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-navy text-white overflow-hidden section-py"
        aria-labelledby="speaking-heading"
      >
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="section-label text-teal-light mb-3">Speaking</p>
              <h1
                id="speaking-heading"
                className="font-serif text-display-xl text-white mb-5 text-balance"
              >
                Keynotes, workshops, and conversations that create change
                <span className="text-teal-light" aria-hidden="true">.</span>
              </h1>
              <p className="font-sans text-body-lg text-white/75 mb-8 max-w-prose-wide">
                Atif speaks to audiences around the world on inclusion, neurodiversity,
                accessibility, and systems change. His talks are grounded in lived experience,
                rigorous thinking, and a commitment to practical action.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact?type=speaking" className="btn-primary">
                  Invite Atif to speak
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="#topics" className="btn-outline-teal border-white text-white hover:bg-white hover:text-navy">
                  View topics
                </Link>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[3/2] rounded-2xl overflow-hidden">
                <Image
                  src="/images/atif-speaking-hero.webp"
                  alt="Atif Choudhury speaking at a conference, holding a microphone and engaging with the audience"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking topics */}
      <section
        id="topics"
        className="section-py bg-cream"
        aria-labelledby="topics-heading"
      >
        <div className="container-content">
          <div className="mb-10">
            <p className="section-label mb-3">Speaking topics</p>
            <h2 id="topics-heading" className="font-serif text-display-lg text-navy">
              Six core topics. Endless conversations.
            </h2>
          </div>

          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6" role="list">
            {speakingTopics.map(({ id, icon: Icon, title, description, outcomes, audience, formats }) => (
              <li key={id} id={id}>
                <article className="card p-6 h-full flex flex-col">
                  <div
                    className="w-11 h-11 rounded-xl bg-teal-lighter flex items-center justify-center mb-4"
                    aria-hidden="true"
                  >
                    <Icon size={21} className="text-teal" />
                  </div>
                  <h3 className="font-serif font-bold text-display-sm text-navy mb-3">
                    {title}
                  </h3>
                  <p className="font-sans text-body-md text-text-secondary mb-4 flex-1">
                    {description}
                  </p>

                  {/* Outcomes */}
                  <div className="mb-4">
                    <h4 className="font-sans font-semibold text-body-sm text-text-muted uppercase tracking-wider mb-2">
                      Key outcomes
                    </h4>
                    <ul className="space-y-1.5" role="list">
                      {outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2">
                          <CheckCircle2
                            size={15}
                            className="text-teal flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-sans text-body-sm text-text-secondary">{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Meta */}
                  <div className="pt-4 border-t border-border-subtle space-y-2">
                    <div className="flex gap-2 flex-wrap">
                      <span className="font-sans font-semibold text-body-sm text-text-muted">Audience:</span>
                      <span className="font-sans text-body-sm text-text-secondary">{audience}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span className="font-sans font-semibold text-body-sm text-text-muted">Formats:</span>
                      <span className="font-sans text-body-sm text-text-secondary">{formats.join(' · ')}</span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engagement formats */}
      <section className="section-py bg-white" aria-labelledby="formats-heading">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="section-label mb-3">Engagement formats</p>
              <h2 id="formats-heading" className="font-serif text-display-md text-navy mb-4">
                How we can work together
              </h2>
              <p className="font-sans text-body-lg text-text-secondary">
                Every engagement is tailored to your organisation, audience, and objectives.
                Atif works with event organisers, HR teams, leadership groups, and conference
                producers to design the right format for your needs.
              </p>
            </div>
            <ul className="space-y-3" role="list">
              {engagementFormats.map(({ title, description }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border-subtle bg-cream"
                >
                  <div
                    className="flex-shrink-0 w-2 h-2 rounded-full bg-teal mt-2.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-sans font-semibold text-body-md text-navy">
                      {title}
                    </span>
                    <span className="block font-sans text-body-sm text-text-secondary">
                      {description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-py bg-cream" aria-labelledby="testimonials-heading">
        <div className="container-content">
          <p className="section-label mb-3">What people say</p>
          <h2 id="testimonials-heading" className="font-serif text-display-md text-navy mb-8">
            Client testimonials
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {testimonials.map(({ id, quote, author, role, org }) => (
              <li key={id}>
                <blockquote className="card p-6 h-full flex flex-col">
                  <Quote
                    size={28}
                    className="text-teal mb-4 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <p className="font-sans text-body-md text-text-secondary italic flex-1 mb-5">
                    &ldquo;{quote}&rdquo;
                  </p>
                  <footer>
                    <cite className="not-italic">
                      <span className="block font-sans font-semibold text-body-md text-navy">
                        {author}
                      </span>
                      <span className="block font-sans text-body-sm text-text-secondary">
                        {role}, {org}
                      </span>
                    </cite>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Notable engagements */}
      <section className="section-py bg-white" aria-labelledby="engagements-heading">
        <div className="container-content">
          <p className="section-label mb-3">Track record</p>
          <h2 id="engagements-heading" className="font-serif text-display-md text-navy mb-6">
            Notable speaking engagements
          </h2>
          <ul
            className="flex flex-wrap gap-2"
            role="list"
            aria-label="Organisations and events Atif has spoken at"
          >
            {notableEngagements.map((org) => (
              <li
                key={org}
                className="px-4 py-2 rounded-full bg-cream border border-border-subtle font-sans text-body-sm text-text-secondary"
              >
                {org}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking CTA */}
      <section
        className="section-py bg-teal text-white"
        aria-labelledby="booking-cta-heading"
      >
        <div className="container-content text-center max-w-2xl">
          <h2 id="booking-cta-heading" className="font-serif text-display-lg text-white mb-4">
            Ready to book Atif?
          </h2>
          <p className="font-sans text-body-lg text-white/80 mb-8">
            Get in touch to discuss your event, workshop, or advisory need. Atif is available
            globally for in-person and virtual engagements.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact?type=speaking"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-semibold text-body-sm bg-white text-teal hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal transition-colors duration-150"
            >
              Invite Atif to speak
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="mailto:atif@callingallminds.com?subject=Speaking%20enquiry"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-semibold text-body-sm bg-transparent text-white border-2 border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal transition-colors duration-150"
            >
              Email directly
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
