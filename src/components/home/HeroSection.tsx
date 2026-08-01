import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Calendar } from 'lucide-react'

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-cream"
      aria-labelledby="hero-heading"
    >
      {/* Decorative teal watercolour background element */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <ellipse cx="400" cy="300" rx="280" ry="320" fill="#007A7A" fillOpacity="0.35" />
          <ellipse cx="480" cy="200" rx="180" ry="200" fill="#005F5F" fillOpacity="0.2" />
          <ellipse cx="320" cy="450" rx="200" ry="180" fill="#007A7A" fillOpacity="0.15" />
        </svg>
      </div>

      <div className="container-content relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[560px] py-14 md:py-20">
          {/* Text content */}
          <div className="order-2 lg:order-1 max-w-xl">
            <h1
              id="hero-heading"
              className="font-serif text-display-xl text-navy mb-5 text-balance"
            >
              Inclusive systems thinker, speaker and advisor
              <span className="text-teal" aria-hidden="true">.</span>
            </h1>

            <p className="font-sans text-body-lg text-text-secondary mb-8 max-w-prose-wide">
              Helping organisations design better futures for disabled and neurodivergent people
              through technology, culture and practical change.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link href="/contact" className="btn-primary">
                <Calendar size={17} aria-hidden="true" />
                Book a conversation
              </Link>
              <Link
                href="https://callingallminds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Explore Calling All Minds
              </Link>
            </div>

            <Link href="/thinking" className="btn-text">
              Read Atif&apos;s work
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Portrait image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-72 h-80 sm:w-96 sm:h-[440px] lg:w-[440px] lg:h-[520px]">
              <Image
                src="/images/atif-choudhury-hero.webp"
                alt="Atif Choudhury — inclusive systems thinker, speaker and advisor"
                fill
                priority
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 440px"
                className="object-cover object-top rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
