import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { TrustBar } from '@/components/home/TrustBar'
import { WhatIWorkOn } from '@/components/home/WhatIWorkOn'
import { FeaturedThinking } from '@/components/home/FeaturedThinking'
import { SpeakingAdvisory } from '@/components/home/SpeakingAdvisory'
import { CurrentWork } from '@/components/home/CurrentWork'

export const metadata: Metadata = {
  title: 'Atif Choudhury — Inclusive Systems Thinker, Speaker & Advisor',
  description:
    'Atif Choudhury is an inclusive systems thinker, keynote speaker, and advisor helping organisations design better futures for disabled and neurodivergent people through technology, culture and practical change.',
  alternates: {
    canonical: 'https://atifchoudhury.com',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <WhatIWorkOn />
      <FeaturedThinking />
      <SpeakingAdvisory />
      <CurrentWork />
    </>
  )
}
