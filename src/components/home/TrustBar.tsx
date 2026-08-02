import { Users, MessageSquare, Mic, Shield, Globe } from 'lucide-react'

const credentials = [
  {
    icon: Users,
    title: 'Co-founder,',
    subtitle: 'Calling All Minds',
    href: 'https://callingallminds.com',
  },
  {
    icon: MessageSquare,
    title: 'Advisor on assistive',
    subtitle: 'technology and inclusion',
    href: '/about',
  },
  {
    icon: Mic,
    title: 'Speaker on neurodiversity,',
    subtitle: 'accessibility & systems change',
    href: '/speaking',
  },
  {
    icon: Shield,
    title: 'Trustee,',
    subtitle: 'Disability Rights UK',
    href: 'https://www.disabilityrightsuk.org/',
  },
  {
    icon: Globe,
    title: 'WHO advisor on',
    subtitle: 'assistive technology',
    href: 'https://www.who.int/',
  },
]

export function TrustBar() {
  return (
    <section
      className="bg-white"
      aria-label="Key credentials and roles"
    >
      <div className="container-content">
        <div className="border-t border-b border-border-subtle py-6">
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5"
            role="list"
          >
            {credentials.map(({ icon: Icon, title, subtitle, href }) => {
              const isExternal = href.startsWith('http')
              return (
                <li key={title}>
                  <a
                    href={href}
                    {...(isExternal
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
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
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
