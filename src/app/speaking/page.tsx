import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Layers, Users, Globe, Leaf, Heart, TrendingUp,
  ArrowRight, Quote, CheckCircle2
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Speaking & Advisory | Invite Atif Choudhury',
  description:
    'Invite Atif Choudhury for keynotes on systems change, social enterprise, neuroinclusion, solidarity, intersectionality and the economics of participation. Available globally.',
  alternates: { canonical: 'https://atifchoudhury.com/speaking' },
  openGraph: {
    title: 'Speaking & Advisory | Atif Choudhury',
    description: 'Keynotes, workshops and advisory conversations on systems change, social enterprise, neuroinclusion and solidarity.',
    url: 'https://atifchoudhury.com/speaking',
  },
}

const speakingTopics = [
  {
    id: 'good-intentions',
    icon: Layers,
    title: 'Good intentions are not infrastructure',
    description:
      'Most organisations have values. Few have built the systems to practise them. I challenge leaders to close the gap between what they say and what people actually experience — across inclusion, accessibility, culture and public services.',
    outcomes: [
      'Understand why intention without infrastructure fails',
      'Identify where your systems contradict your values',
      'Practical frameworks for turning policy into lived experience',
    ],
    audience: 'Leadership teams, public sector, conference audiences',
    formats: ['Keynote', 'Workshop', 'Advisory conversation'],
  },
  {
    id: 'anticipatory-welcome',
    icon: Users,
    title: 'The Anticipatory Welcome',
    description:
      'My original framework for designing inclusion before people arrive — not retrofitting it as an afterthought. This talk challenges organisations to stop asking people to disclose, justify and fight their way in, and start building systems that expect difference from the outset.',
    outcomes: [
      'Understand the difference between reactive and anticipatory inclusion',
      'Apply the Anticipatory Welcome to workplace design and culture',
      'Build systems that expect and celebrate neurodiversity and disability',
    ],
    audience: 'HR leaders, D&I teams, senior leadership, all-staff',
    formats: ['Keynote', 'Workshop', 'Masterclass'],
  },
  {
    id: 'who-gets-to-participate',
    icon: Globe,
    title: 'Who gets to participate?',
    description:
      'Employment, poverty, technology, education and civil society all share the same design flaw: they were built for a narrow idea of who counts. I explore what participation really means — and what it takes to redesign systems so more people can be inside them.',
    outcomes: [
      'Reframe inclusion as a participation and power question',
      'Connect workforce exclusion to poverty, technology and policy',
      'Design interventions that address root causes, not symptoms',
    ],
    audience: 'Policy makers, public sector, social enterprise, education',
    formats: ['Keynote', 'Panel', 'Advisory conversation'],
  },
  {
    id: 'solidarity-made-practical',
    icon: Leaf,
    title: 'Solidarity made practical',
    description:
      'From co-founding Zaytoun — the world\'s first Fairtrade Palestinian olive oil enterprise — to building disabled-led social enterprises, I show how values can become commerce, livelihoods and lasting infrastructure without losing their meaning.',
    outcomes: [
      'Understand how solidarity translates into sustainable enterprise',
      'Learn from 20+ years of values-led business building',
      'Apply social enterprise thinking to your own organisation',
    ],
    audience: 'Social enterprise sector, ethical trade, leadership, investors',
    formats: ['Keynote', 'Fireside conversation', 'Panel'],
  },
  {
    id: 'beyond-labels',
    icon: Heart,
    title: 'Beyond labels: race, class, disability and belonging',
    description:
      'Intersectionality is not a buzzword — it is the reality of most people\'s lives. As a British Bangladeshi, neurodivergent, care-experienced social entrepreneur, I explore what it means to lead from the edges and why single-axis approaches to inclusion always fall short.',
    outcomes: [
      'Understand intersectionality beyond theory',
      'Challenge single-axis D&I approaches',
      'Build cultures of genuine belonging, not category management',
    ],
    audience: 'Leadership, D&I professionals, policy makers, education',
    formats: ['Keynote', 'Workshop', 'Panel', 'Academic lecture'],
  },
  {
    id: 'economics-of-inclusion',
    icon: TrendingUp,
    title: 'The economics of inclusion',
    description:
      'Workforce participation, retention, burnout, productivity and national policy are all connected. I make the economic case for inclusion — not as a moral argument dressed in numbers, but as a genuine analysis of what exclusion costs and what participation creates.',
    outcomes: [
      'Quantify the cost of exclusion in your organisation',
      'Connect neuroinclusion to retention, productivity and innovation',
      'Build the business case for systemic change',
    ],
    audience: 'C-suite, finance leaders, HR directors, policy makers',
    formats: ['Keynote', 'Executive workshop', 'Advisory conversation'],
  },
]

const engagementFormats = [
  { title: 'Keynote Speaking', description: 'In-person and virtual, global. 30–90 minutes.' },
  { title: 'Executive & Leadership Workshops', description: 'Half-day or full-day, tailored to your organisation.' },
  { title: 'Strategic Advisory', description: 'Ongoing advisory relationships and project-based work.' },
  { title: 'Panel Discussions & Fireside Conversations', description: 'Moderated or open format, in-person or virtual.' },
  { title: 'Media Commentary', description: 'Connecting disability, work, race, poverty, technology and public policy.' },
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
  'Social Enterprise World Forum', 'Health & Wellbeing @ Work (NEC Birmingham)',
  'International Neurodiversity Conference (Dubai)', 'Global ADHD Conference',
  'Neurodiversity Pride Day', 'Neurodiversity in Business', 'EY Accessibility',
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
              <p className="section-label text-white/60 mb-3">Speaking &amp; Advisory</p>
              <h1
                id="speaking-heading"
                className="font-serif text-display-xl text-white mb-5 text-balance"
              >
                Talks that shift rooms. Ideas that reshape systems
                <span className="text-white/60" aria-hidden="true">.</span>
              </h1>
              <p className="font-sans text-body-lg text-white/75 mb-8 max-w-prose-wide">
                I speak to audiences around the world about systems change, social enterprise, neuroinclusion, disability justice, race, solidarity and the future of work. My talks are grounded in three decades of building things — not just describing problems.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/book" className="btn-primary">
                  Arrange a call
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
                  alt="Atif Choudhury speaking at a conference"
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
              Six themes. One thread: building participation.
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
                I work with event organisers, leadership groups, and conference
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
            Let&apos;s have a conversation
          </h2>
          <p className="font-sans text-body-lg text-white/80 mb-8">
            Get in touch to discuss your event, workshop, or advisory need. I am available
            globally for in-person and virtual engagements.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-sans font-semibold text-body-sm bg-white text-teal hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal transition-colors duration-150"
            >
              Arrange a call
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
