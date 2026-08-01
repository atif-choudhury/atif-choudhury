import type { Metadata } from 'next'
import { ThinkingGrid } from './ThinkingGrid'
import { Download, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thinking | Articles, Talks & Interviews by Atif Choudhury',
  description:
    "Atif Choudhury's articles, keynote talks, video interviews & podcasts on neurodiversity, accessibility, inclusion and systems change.",
  alternates: { canonical: 'https://atifchoudhury.com/thinking' },
  openGraph: {
    title: 'Thinking | Atif Choudhury',
    description: 'Articles, talks and insights on inclusion, neurodiversity and systems change.',
    url: 'https://atifchoudhury.com/thinking',
  },
}

export default function ThinkingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy text-white section-py-sm"
        aria-labelledby="thinking-heading"
      >
        <div className="container-content max-w-3xl">
          <p className="section-label text-teal-light mb-3">Thinking</p>
          <h1
            id="thinking-heading"
            className="font-serif text-display-xl text-white mb-4 text-balance"
          >
            Articles, research, and insights.
          </h1>
          <p className="font-sans text-body-lg text-white/75 max-w-prose-wide">
            Writing, speaking, and conversations on inclusion, neurodiversity, accessibility,
            and systems change — from keynote stages to peer-reviewed publications.
          </p>
        </div>
      </section>

      {/* Filterable grid — client component */}
      <ThinkingGrid />

      {/* Press kit */}
      <section
        className="section-py bg-cream border-t border-border-subtle"
        aria-labelledby="press-kit-heading"
      >
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="section-label mb-3">Press kit</p>
              <h2 id="press-kit-heading" className="font-serif text-display-md text-navy mb-4">
                Media resources
              </h2>
              <p className="font-sans text-body-lg text-text-secondary mb-6">
                For journalists, editors, and event organisers. Download high-resolution
                photography and biography copy, or get in touch directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/images/atif-choudhury-headshot@2x.webp"
                  download="atif-choudhury-headshot.webp"
                  className="btn-primary"
                >
                  <Download size={16} aria-hidden="true" />
                  Download headshot (hi-res)
                </a>
                <a
                  href="mailto:atif@callingallminds.com?subject=Media%20enquiry"
                  className="btn-secondary"
                >
                  <Mail size={16} aria-hidden="true" />
                  Media enquiry
                </a>
              </div>
            </div>

            {/* Bio snippets */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-border-subtle p-5">
                <h3 className="font-sans font-semibold text-body-sm text-text-muted uppercase tracking-wider mb-2">
                  Short bio (50 words)
                </h3>
                <p className="font-sans text-body-md text-text-secondary italic">
                  &ldquo;Atif Choudhury is an inclusive systems thinker, keynote speaker, and advisor.
                  CEO of Calling All Minds and co-founder of Zaytoun CiC, he has spent three
                  decades helping organisations design better futures for disabled and
                  neurodivergent people through technology, culture, and practical change.&rdquo;
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border-subtle p-5">
                <h3 className="font-sans font-semibold text-body-sm text-text-muted uppercase tracking-wider mb-2">
                  Speaker introduction (one sentence)
                </h3>
                <p className="font-sans text-body-md text-text-secondary italic">
                  &ldquo;Atif Choudhury is a globally recognised keynote speaker, social entrepreneur,
                  and inclusion advocate with thirty years of experience transforming how
                  organisations think about disability, neurodiversity, and systemic change.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
