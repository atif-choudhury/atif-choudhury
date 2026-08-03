import Link from 'next/link'
import { Users, Leaf, Globe, Shield, Award } from 'lucide-react'

const credentials = [
  {
    icon: Users,
    title: 'CEO,',
    subtitle: 'Calling All Minds',
    href: '/calling-all-minds',
  },
  {
    icon: Leaf,
    title: 'Co-founder,',
    subtitle: 'Zaytoun CIC',
    href: 'https://www.zaytoun.uk/our-story',
  },
  {
    icon: Globe,
    title: 'WHO adviser on',
    subtitle: 'assistive technology',
    href: 'https://www.who.int/',
  },
  {
    icon: Shield,
    title: 'Former Trustee,',
    subtitle: 'Disability Rights UK (2019–2025)',
    href: 'https://www.disabilityrightsuk.org/',
  },
  {
    icon: Award,
    title: 'Diversity',
    subtitle: 'Power List 2025/26',
    href: 'https://diversitypowerlist.com/atif-choudhury/',
  },
]

export function TrustBar() {
  return (
    <section
      className="bg-white py-6 relative z-10 -mb-px"
      aria-label="Key credentials and roles"
    >
      <div className="container-content">
        <ul
          className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5"
          role="list"
        >
          {credentials.map(({ icon: Icon, title, subtitle, href }) => {
            const isExternal = href.startsWith('http')
            return (
              <li key={title}>
                <Link
                  href={href}
                  {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-start gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 rounded"
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-full bg-teal-lighter flex items-center justify-center mt-0.5"
                    aria-hidden="true"
                  >
                    <Icon size={17} className="text-teal" />
                  </div>
                  <div>
                    <span className="block font-sans font-semibold text-body-sm text-text-primary group-hover:text-teal transition-colors duration-150">
                      {title}
                    </span>
                    <span className="block font-sans text-body-sm text-text-secondary">
                      {subtitle}
                    </span>
                  </div>
                  {isExternal && <span className="sr-only"> (opens in new tab)</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
