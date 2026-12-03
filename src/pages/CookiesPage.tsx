import { Seo } from '../components/Seo'
import { LegalPage } from '../components/layout/LegalPage'
import { Notice } from '../components/ui/Notice'
import seoData from '../data/seo.json'

const seo = seoData.cookies

const sections = [
  { id: 'what-are-cookies', label: 'What cookies are' },
  { id: 'cookies-we-use', label: 'Cookies we use' },
  { id: 'third-party', label: 'Third-party services' },
  { id: 'managing', label: 'Managing cookies' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
]

export function CookiesPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />
      <LegalPage
        index="10"
        label="Cookie Policy"
        title="Cookies and similar technologies on this website."
        intro="This policy explains how cookies are used on the RADEVSEC website and how you can control them in your browser."
        sections={sections}
      >
        <h2 id="what-are-cookies">What cookies are</h2>
        <p>
          A cookie is a small text file that a website can store in your browser. Cookies are used
          for many purposes, including keeping a site secure, remembering preferences and measuring
          how a site is used.
        </p>

        <h2 id="cookies-we-use">Cookies we use</h2>
        <p>
          This website does not currently set advertising, analytics or profiling cookies. We do not
          use cookies to track you across other websites.
        </p>
        <p>
          Our hosting and security provider may set strictly necessary cookies to protect the
          website and distinguish individual users — for example, for bot protection and service
          security. These cookies are used to deliver and protect the site, not for advertising.
        </p>
        <p>
          Because the site does not currently use non-essential cookies, no cookie consent banner is
          displayed.
        </p>

        <h2 id="third-party">Third-party services</h2>
        <p>
          The website is hosted on infrastructure that may use security services to protect it.
          These services may process technical request information and set strictly necessary
          security cookies. The final policy should identify the hosting and security providers
          involved.
        </p>

        <h2 id="managing">Managing cookies</h2>
        <p>
          You can control or delete cookies through your browser settings. Blocking strictly
          necessary cookies may affect the security or functionality of the website.
        </p>

        <h2 id="changes">Changes</h2>
        <p>
          If analytics, advertising or other non-essential cookies are introduced, this policy will
          be updated and consent will be obtained where required. The revision date will be added
          when the policy is approved for publication.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          Questions about this policy can be sent through the <a href="/contact">contact form</a>.
          Official email and telephone details will be published once confirmed.
        </p>

        <Notice className="mt-10" title="Review notes for RADEVSEC">
          Before publication, confirm the cookies set by the hosting and security providers, add a
          revision date and put a consent mechanism in place before introducing any analytics or
          marketing cookies. This page is not legal advice.
        </Notice>
      </LegalPage>
    </>
  )
}
