import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Headphones, ExternalLink } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Podcast | Neuroinclusion: Across the Pond and Beyond',
  description:
    'A podcast series co-hosted by Atif Choudhury and Pasha Marlowe exploring neuroinclusion across cultures, systems, and lived experiences. Available on Apple Podcasts and YouTube.',
  alternates: { canonical: 'https://atifchoudhury.com/podcast' },
  openGraph: {
    title: 'Neuroinclusion: Across the Pond and Beyond',
    description: 'A podcast series exploring neuroinclusion across cultures, systems, and lived experiences.',
    url: 'https://atifchoudhury.com/podcast',
  },
}

const episodes = [
  {
    number: 6,
    title: 'ADHD Tax, Neurodiverse Relationships, and Window Seats',
    description: 'Exploring the hidden costs of ADHD, navigating neurodiverse partnerships, and the metaphor of window seats in life and work.',
    duration: '56 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=8K-ea8OpUS4',
    date: 'June 2026',
  },
  {
    number: 5,
    title: 'Drop the Disorder and Depathologise Mental Health',
    description: 'Challenging the medicalisation of neurodivergence and mental health, and what changes when we stop treating difference as disease.',
    duration: '45 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=zyr1BF5mR2Y',
    date: 'June 2026',
  },
  {
    number: 4,
    title: 'ADHD, Autism, and RSD: A Cultural Lens',
    description: 'How culture shapes the experience of ADHD, autism and rejection sensitivity. A conversation across British and American perspectives.',
    duration: '39 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=D5YTz_accfI',
    date: 'May 2026',
  },
  {
    number: 3,
    title: 'Co-Regulation and Collective Liberation',
    description: 'Moving beyond individual coping strategies to explore how communities and systems can support neurodivergent flourishing.',
    duration: '41 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=GPxZ4CyVxRk',
    date: 'May 2026',
  },
  {
    number: 2,
    title: 'Nervous System Diversity and Glimmers of Hope',
    description: 'Understanding nervous system diversity, finding glimmers in daily life, and building environments that support regulation.',
    duration: '44 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=D0nL0SSHiLo',
    date: 'April 2026',
  },
  {
    number: 1,
    title: 'Neuroinclusion: Across the Pond and Beyond, First Episode',
    description: 'The inaugural episode. Atif and Pasha introduce the podcast, share their stories, and set out what neuroinclusion means across cultures and continents.',
    duration: '41 min',
    youtubeUrl: 'https://www.youtube.com/watch?v=XODzDTEcgLI',
    date: 'April 2026',
  },
]

export default function PodcastPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy text-white section-py"
        aria-labelledby="podcast-heading"
      >
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <p className="section-label text-white/60 mb-3">Podcast</p>
              <h1
                id="podcast-heading"
                className="font-serif text-display-xl text-white mb-5 text-balance"
              >
                Neuroinclusion: Across the Pond and Beyond
                <span className="text-white/60" aria-hidden="true">.</span>
              </h1>
              <p className="font-sans text-body-lg text-white/75 mb-8 max-w-prose-wide">
                A podcast I co-host with Pasha Marlowe, exploring neuroinclusion across cultures, systems, and lived experiences. British and American perspectives on neurodiversity, mental health, work and belonging.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://podcasts.apple.com/nz/podcast/neuroinclusion-across-the-pond-and-beyond/id1548282200"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Headphones size={17} aria-hidden="true" />
                  Listen on Apple Podcasts
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@PashaMarlowe/videos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-sans font-semibold text-body-sm bg-transparent text-white border-2 border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy transition-colors duration-150"
                >
                  Watch on YouTube
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>

            {/* Podcast cover art */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/podcast-cover.webp"
                  alt="Neuroinclusion: Conversations from Across the Pond and Beyond, podcast cover art showing hosts Pasha and Atif"
                  fill
                  priority
                  sizes="(max-width: 1024px) 256px, 320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the hosts */}
      <section className="section-py bg-cream" aria-labelledby="hosts-heading">
        <div className="container-content">
          <p className="section-label mb-3">Your hosts</p>
          <h2 id="hosts-heading" className="font-serif text-display-md text-navy mb-8">
            Two continents. One conversation.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Atif */}
            <div className="card p-6 flex items-start gap-5">
              <div className="flex-shrink-0">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-teal/30">
                  <Image
                    src="/images/atif-choudhury-headshot.webp"
                    alt="Atif Choudhury"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-display-sm text-navy mb-1">
                  Atif Choudhury
                </h3>
                <p className="font-sans text-body-sm text-teal font-medium mb-3">
                  Social entrepreneur, CEO of Calling All Minds
                </p>
                <p className="font-sans text-body-md text-text-secondary">
                  Based in Brighton, UK. Three decades of building fairer systems across disability justice, social enterprise and workplace change. Dyslexic and ADHD. British Bangladeshi.
                </p>
              </div>
            </div>

            {/* Pasha */}
            <div className="card p-6 flex items-start gap-5">
              <div className="flex-shrink-0">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-teal/30">
                  <Image
                    src="/images/pasha-marlowe-headshot.webp"
                    alt="Pasha Marlowe"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-display-sm text-navy mb-1">
                  Pasha Marlowe, MFT
                </h3>
                <p className="font-sans text-body-sm text-teal font-medium mb-3">
                  Neurodiversity speaker, author, therapist
                </p>
                <p className="font-sans text-body-md text-text-secondary">
                  Based in the US. Author of &ldquo;Creating Cultures of Neuroinclusion&rdquo;. 32 years as a mental health professional and 55 years of lived experience as a multiply-neurodivergent person.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="section-py bg-white" aria-labelledby="episodes-heading">
        <div className="container-content">
          <p className="section-label mb-3">Episodes</p>
          <h2 id="episodes-heading" className="font-serif text-display-md text-navy mb-4">
            All episodes
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-8 max-w-prose-wide">
            New episodes returning after September 2026 with guests. Subscribe on Apple Podcasts to be notified.
          </p>
          <ol className="space-y-4">
            {episodes.map(({ number, title, description, duration, youtubeUrl, date }) => (
              <li key={number}>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block card p-5 hover:border-teal/40 hover:shadow-card transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-lighter flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="font-sans font-bold text-body-sm text-teal">{number}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif font-bold text-display-sm text-navy mb-1 group-hover:text-teal transition-colors duration-150">
                        {title}
                      </h3>
                      <p className="font-sans text-body-sm text-text-secondary mb-2 line-clamp-2">
                        {description}
                      </p>
                      <div className="flex items-center gap-3 text-body-sm text-text-muted">
                        <span>{date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{duration}</span>
                      </div>
                    </div>
                    <ExternalLink size={16} className="text-text-muted flex-shrink-0 mt-1 group-hover:text-teal transition-colors" aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-cream">
        <div className="container-content text-center max-w-2xl">
          <h2 className="font-serif text-display-md text-navy mb-4">
            Want Atif on your podcast?
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-6">
            I am available for podcast guest appearances, panel discussions and media commentary on systems change, social enterprise, neuroinclusion, disability justice and intersectionality.
          </p>
          <Link href="/book" className="btn-primary inline-flex">
            Arrange a call
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
