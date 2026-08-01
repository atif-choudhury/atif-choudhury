import type { ThinkingItem } from '@/types'

// NOTE: Add real thumbnail images to public/images/thinking/ and set the
// image property on each item to show photos instead of the icon fallback.
// Example: image: '/images/thinking/neurodiversity-at-work.webp'

export const thinkingItems: ThinkingItem[] = [
  {
    id: 'neurodiversity-at-work',
    type: 'article',
    title: 'Neurodiversity at work: from awareness to action',
    publication: 'Disability Rights UK',
    date: '2024-02',
    readTime: '6 min read',
    excerpt:
      'Moving beyond awareness campaigns towards systemic change that creates genuinely inclusive workplaces for neurodivergent people.',
    href: 'https://www.disabilityrightsuk.org/',
    featured: true,
  },
  {
    id: 'business-case-accessibility',
    type: 'video',
    title: 'The business case for accessibility done right',
    publication: 'EY Accessibility',
    date: '2024-01',
    watchTime: '8 min watch',
    excerpt:
      'Why accessibility is not a compliance exercise but a commercial and ethical imperative for every organisation.',
    href: 'https://www.youtube.com/watch?v=zl44TLlR1oE',
    featured: true,
  },
  {
    id: 'designing-better-systems',
    type: 'talk',
    title: 'Designing better systems for everyone',
    publication: 'Global Inclusion Summit',
    date: '2023-11',
    watchTime: '24 min watch',
    excerpt:
      'A keynote exploring how inclusive design principles can transform organisations and unlock human potential.',
    href: 'https://www.youtube.com/watch?v=PRcwJ3lnTic',
    featured: true,
  },
  {
    id: 'assistive-technology-human-potential',
    type: 'article',
    title: 'Assistive technology and human potential',
    publication: 'Open Inclusion',
    date: '2023-10',
    readTime: '7 min read',
    excerpt:
      'How the right assistive and adaptive tools can remove friction, unlock participation, and transform lives.',
    href: 'https://www.callingallminds.com/',
    featured: true,
  },
  {
    id: 'building-inclusive-organisations',
    type: 'interview',
    title: 'Interview: Building inclusive organisations',
    publication: 'Changeboard',
    date: '2023-09',
    watchTime: '32 min watch',
    excerpt:
      'A wide-ranging conversation on what it really takes to build organisations where everyone can thrive.',
    href: 'https://www.youtube.com/watch?v=Xw6dBmjqDkc',
    featured: true,
  },
  {
    id: 'accessibility-advantage',
    type: 'report',
    title: 'The accessibility advantage',
    publication: 'AXS Collective',
    date: '2023-08',
    readTime: 'PDF',
    excerpt:
      'A comprehensive report on how organisations that embed accessibility as infrastructure outperform those that treat it as compliance.',
    href: 'https://callingallminds.com/',
    featured: true,
  },
  {
    id: 'anticipatory-welcome',
    type: 'article',
    title: 'An anticipatory welcome: the key to thriving for black and brown neurodiverse talent',
    publication: 'HR Magazine',
    date: '2023-06',
    readTime: '8 min read',
    excerpt:
      'Introducing the concept of the Anticipatory Welcome — designing inclusion before people arrive, not as an afterthought.',
    href: 'https://www.hrmagazine.co.uk/content/comment/an-anticipatory-welcome-the-key-to-thriving-for-black-and-brown-neurodiverse-talent',
  },
  {
    id: 'pushback-edi',
    type: 'article',
    title: 'Pushback against EDI is an opportunity, not a barrier',
    publication: 'HRZone',
    date: '2023-04',
    readTime: '5 min read',
    excerpt:
      'Why resistance to equality, diversity and inclusion work is a signal to go deeper, not a reason to retreat.',
    href: 'https://hrzone.com/pushback-against-edi-is-an-opportunity-not-a-barrier/',
  },
  {
    id: 'race-adhd-justice',
    type: 'talk',
    title: 'Race, ADHD and justice',
    publication: 'Global ADHD Conference',
    date: '2024-05',
    watchTime: '45 min watch',
    excerpt:
      'Exploring the intersection of race, neurodivergence, and systemic injustice — and what organisations must do differently.',
    href: 'https://www.youtube.com/watch?v=Xw6dBmjqDkc',
  },
  {
    id: 'neurodiversity-pride-keynote',
    type: 'talk',
    title: 'UK Country Keynote — Neurodiversity Pride Day 2025',
    publication: 'Neurodiversity Pride Day',
    date: '2025-06',
    watchTime: '30 min watch',
    excerpt:
      'The annual UK keynote celebrating neurodivergent identity and calling for systemic change in workplaces and society.',
    href: 'https://www.youtube.com/watch?v=UgUEEBEYk78',
  },
  {
    id: 'diversity-social-change-superpower',
    type: 'video',
    title: 'Diversity can be a social change superpower',
    publication: 'Pioneers Post',
    date: '2022-07',
    watchTime: '12 min watch',
    excerpt:
      'How embracing diversity as a strategic asset — not a compliance requirement — unlocks transformative social change.',
    href: 'https://www.pioneerspost.com/videos/20220708/diversity-social-change-superpower-olive-oil-entrepreneur-atif-choudhury',
  },
  {
    id: 'neuroinclusion-podcast',
    type: 'podcast',
    title: 'Neuroinclusion: Across the Pond and Beyond',
    publication: 'Co-hosted with Pasha Marlowe',
    date: '2024-01',
    watchTime: 'Ongoing series',
    excerpt:
      'A podcast series exploring neuroinclusion across cultures, systems, and lived experiences.',
    href: 'https://neuroinclusion.buzzsprout.com/',
  },
  {
    id: 'welsh-parliament-keynote',
    type: 'talk',
    title: 'Beyond Labels — Welsh Parliament Keynote',
    publication: 'Welsh Parliament / Senedd',
    date: '2023-03',
    watchTime: '35 min watch',
    excerpt:
      'A landmark keynote at the Welsh Parliament on moving beyond diagnostic labels towards genuine inclusion.',
    href: 'https://www.youtube.com/watch?v=zl44TLlR1oE',
  },
  {
    id: 'my-whole-self',
    type: 'article',
    title: 'My Whole Self: Atif Choudhury',
    publication: 'MHFA England',
    date: '2022-10',
    readTime: '4 min read',
    excerpt:
      'A personal reflection on identity, mental health, and what it means to bring your whole self to work.',
    href: 'https://mhfaengland.org/mhfa-centre/blog/my-whole-self-atif-choudhury/',
  },
]

export const featuredThinking = thinkingItems.filter((item) => item.featured)
