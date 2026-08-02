import type { Metadata } from 'next'
import { BookingFlow } from './BookingFlow'

export const metadata: Metadata = {
  title: 'Arrange a Call | Atif Choudhury',
  description: 'Arrange a 15-minute conversation with Atif Choudhury. Available for speaking enquiries, advisory conversations, partnerships and media commentary.',
  alternates: { canonical: 'https://atifchoudhury.com/book' },
}

export default function BookPage() {
  return (
    <main id="main-content" className="min-h-screen bg-cream">
      {/* Page header */}
      <section className="bg-navy text-white py-14 md:py-20">
        <div className="container-content max-w-3xl">
          <p className="section-label text-white/60 mb-3">Speaking, advisory &amp; strategic conversations</p>
          <h1 className="font-serif text-display-xl text-white mb-4">
            Arrange a call<span className="text-white/60">.</span>
          </h1>
          <p className="font-sans text-body-lg text-white/80 max-w-prose">
            Atif is available for speaking enquiries, advisory conversations, and strategic
            discussions on inclusion, neurodiversity, disability, social enterprise and
            assistive technology.
          </p>
        </div>
      </section>

      {/* Booking flow */}
      <section className="section-py">
        <div className="container-content max-w-3xl">
          <BookingFlow />
        </div>
      </section>
    </main>
  )
}
