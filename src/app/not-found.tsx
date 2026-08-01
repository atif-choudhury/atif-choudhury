import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="section-py bg-cream min-h-[60vh] flex items-center">
      <div className="container-content text-center max-w-xl">
        <p className="font-serif text-display-xl text-teal font-bold mb-4" aria-hidden="true">
          404
        </p>
        <h1 className="font-serif text-display-md text-navy mb-4">
          Page not found
        </h1>
        <p className="font-sans text-body-lg text-text-secondary mb-8">
          The page you are looking for does not exist or may have moved. Try one of the links
          below, or return to the home page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Back to home
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  )
}
