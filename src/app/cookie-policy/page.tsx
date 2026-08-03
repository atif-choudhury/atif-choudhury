import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How atifchoudhury.com uses cookies and how you can manage your preferences.',
  alternates: { canonical: 'https://atifchoudhury.com/cookie-policy' },
  robots: { index: false },
}

const cookieTable = [
  {
    name: 'ac_cookie_consent',
    category: 'Essential',
    purpose: 'Stores your cookie consent preferences so we do not ask again on every visit.',
    duration: '12 months',
    provider: 'atifchoudhury.com',
  },
  {
    name: '_ga, _ga_*',
    category: 'Analytics',
    purpose: 'Google Analytics 4, measures site usage (pages visited, session duration, referral source). IP addresses are anonymised.',
    duration: '2 years',
    provider: 'Google',
  },
  {
    name: 'ph_*',
    category: 'Analytics',
    purpose: 'PostHog, product analytics to understand how visitors interact with the site. No personal data is sold.',
    duration: 'Session / 1 year',
    provider: 'PostHog',
  },
]

export default function CookiePolicyPage() {
  return (
    <section className="section-py bg-cream" aria-labelledby="cookie-policy-heading">
      <div className="container-content max-w-3xl">
        <h1 id="cookie-policy-heading" className="font-serif text-display-lg text-navy mb-2">
          Cookie Policy
        </h1>
        <p className="font-sans text-body-sm text-text-muted mb-8">
          Last updated: July 2026
        </p>

        <div className="prose-content space-y-8">
          <section aria-labelledby="what-are-cookies">
            <h2 id="what-are-cookies" className="font-serif text-display-sm text-navy mb-3">
              What are cookies?
            </h2>
            <p className="font-sans text-body-md text-text-secondary">
              Cookies are small text files placed on your device when you visit a website. They
              are widely used to make websites work more efficiently and to provide information
              to site owners. This policy explains how atifchoudhury.com uses cookies and how
              you can control them.
            </p>
          </section>

          <section aria-labelledby="how-we-use">
            <h2 id="how-we-use" className="font-serif text-display-sm text-navy mb-3">
              How we use cookies
            </h2>
            <p className="font-sans text-body-md text-text-secondary mb-4">
              We use cookies in the following categories:
            </p>
            <dl className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-border-subtle">
                <dt className="font-sans font-semibold text-body-md text-navy mb-1">
                  Essential cookies
                </dt>
                <dd className="font-sans text-body-md text-text-secondary">
                  These are necessary for the website to function and cannot be switched off.
                  They are set in response to actions you take, such as setting your privacy
                  preferences. You can configure your browser to block these cookies, but some
                  parts of the site may not work as a result.
                </dd>
              </div>
              <div className="p-4 bg-white rounded-xl border border-border-subtle">
                <dt className="font-sans font-semibold text-body-md text-navy mb-1">
                  Analytics cookies
                </dt>
                <dd className="font-sans text-body-md text-text-secondary">
                  These help us understand how visitors use the site, which pages are visited,
                  how long people stay, and where they come from. All data is aggregated and
                  anonymised. We use Google Analytics 4 and PostHog. These cookies are only
                  set after you give your consent.
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="cookies-we-set">
            <h2 id="cookies-we-set" className="font-serif text-display-sm text-navy mb-3">
              Cookies we set
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border-subtle">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">List of cookies used on atifchoudhury.com</caption>
                <thead className="bg-cream">
                  <tr>
                    {['Cookie name', 'Category', 'Purpose', 'Duration', 'Provider'].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-3 font-sans font-semibold text-body-sm text-text-primary border-b border-border-subtle"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-border-subtle">
                  {cookieTable.map(({ name, category, purpose, duration, provider }) => (
                    <tr key={name}>
                      <td className="px-4 py-3 font-mono text-body-sm text-navy whitespace-nowrap">{name}</td>
                      <td className="px-4 py-3 font-sans text-body-sm text-text-secondary">{category}</td>
                      <td className="px-4 py-3 font-sans text-body-sm text-text-secondary">{purpose}</td>
                      <td className="px-4 py-3 font-sans text-body-sm text-text-secondary whitespace-nowrap">{duration}</td>
                      <td className="px-4 py-3 font-sans text-body-sm text-text-secondary">{provider}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="manage" aria-labelledby="manage-heading">
            <h2 id="manage-heading" className="font-serif text-display-sm text-navy mb-3">
              Managing your cookie preferences
            </h2>
            <p className="font-sans text-body-md text-text-secondary mb-4">
              You can change your cookie preferences at any time using the button below. You
              can also control cookies through your browser settings, most browsers allow you
              to block or delete cookies. Note that blocking essential cookies may affect how
              the site works.
            </p>
            <Link
              href="/cookie-policy#manage"
              id="open-cookie-settings-policy"
              className="btn-primary inline-flex"
            >
              Manage cookie settings
            </Link>
          </section>

          <section aria-labelledby="third-party-heading">
            <h2 id="third-party-heading" className="font-serif text-display-sm text-navy mb-3">
              Third-party cookies
            </h2>
            <p className="font-sans text-body-md text-text-secondary">
              Some cookies are set by third-party services that appear on our pages. We do not
              control these cookies. You can find out more about how Google uses data at{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:text-teal-dark underline underline-offset-2"
              >
                policies.google.com
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              , and PostHog&apos;s privacy policy at{' '}
              <a
                href="https://posthog.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:text-teal-dark underline underline-offset-2"
              >
                posthog.com/privacy
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="contact-heading-cookie">
            <h2 id="contact-heading-cookie" className="font-serif text-display-sm text-navy mb-3">
              Questions?
            </h2>
            <p className="font-sans text-body-md text-text-secondary">
              If you have any questions about our use of cookies, please email{' '}
              <a
                href="mailto:atif@callingallminds.com"
                className="text-teal hover:text-teal-dark underline underline-offset-2"
              >
                atif@callingallminds.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
