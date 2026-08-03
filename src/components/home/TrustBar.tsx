import { Users, Leaf, Globe, Shield, Award } from 'lucide-react'

const credentials = [
  {
    icon: Users,
    title: 'CEO,',
    subtitle: 'Calling All Minds',
    href: 'https://callingallminds.com',
    ariaLabel: 'Calling All Minds: CEO, Calling All Minds (opens in new tab)',
  },
  {
    icon: Leaf,
    title: 'Co-founder,',
    subtitle: 'Zaytoun CIC',
    href: 'https://www.zaytoun.uk',
    ariaLabel: 'Co-founder, Zaytoun CIC (opens in new tab)',
  },
  {
    icon: Globe,
    title: 'WHO adviser on',
    subtitle: 'assistive technology',
    href: 'https://www.who.int/',
    ariaLabel: 'WHO adviser on assistive technology (opens in new tab)',
  },
  {
    icon: Shield,
    title: 'Former Trustee,',
    subtitle: 'Disability Rights UK (2019–2025)',
    href: 'https://www.disabilityrightsuk.org/',
    ariaLabel: 'Former Trustee, Disability Rights UK 2019 to 2025 (opens in new tab)',
  },
  {
    icon: Award,
    title: 'Diversity',
    subtitle: 'Power List 2025/26',
    href: 'https://diversitypowerlist.com/atif-choudhury/',
    ariaLabel: 'Diversity Power List 2025/26 (opens in new tab)',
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
          {credentials.map(({ icon: Icon, title, subtitle, href, ariaLabel }) => (
            <li key={title}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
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
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
