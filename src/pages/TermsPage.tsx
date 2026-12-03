import { Seo } from '../components/Seo'
import { LegalPage } from '../components/layout/LegalPage'
import { Notice } from '../components/ui/Notice'
import seoData from '../data/seo.json'

const seo = seoData.terms

const sections = [
  { id: 'about-these-terms', label: 'About these terms' },
  { id: 'website-information', label: 'Website information' },
  { id: 'services-subscriptions', label: 'Services and subscriptions' },
  { id: 'intellectual-property', label: 'Intellectual property' },
  { id: 'acceptable-use', label: 'Acceptable use' },
  { id: 'disclaimers', label: 'Disclaimers' },
  { id: 'liability', label: 'Limitation of liability' },
  { id: 'governing-law', label: 'Governing law' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
]

export function TermsPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />
      <LegalPage
        index="09"
        label="Terms and Conditions"
        title="The terms that govern use of this website."
        intro="These terms apply to your use of the RADEVSEC website. They are separate from any service agreement or written scope signed for a cybersecurity engagement."
        sections={sections}
      >
        <h2 id="about-these-terms">About these terms</h2>
        <p>
          These terms govern access to and use of the RADEVSEC website at{' '}
          <a href="https://www.radev.online">https://www.radev.online</a>. By using the website, you agree to
          these terms. If you do not agree, please do not use the site.
        </p>
        <p>
          A service engagement is governed by a separate written agreement, scope and authorisation.
          Nothing on this website creates a client relationship on its own.
        </p>

        <h2 id="website-information">Website information</h2>
        <p>
          Service descriptions, prices, inclusions and exclusions are provided for information. They
          do not constitute a binding offer. A service engagement begins only when scope,
          authorisation and commercial terms are agreed in writing.
        </p>
        <p>
          We aim to keep the information on this website accurate, but errors and omissions may
          occur. Please confirm the current scope and price directly with RADEVSEC before relying on
          any detail.
        </p>

        <h2 id="services-subscriptions">Services and subscriptions</h2>
        <ul>
          <li>Subscription packages are annual contracts. Prices are stated in XAF.</li>
          <li>
            Where monthly instalments are offered, they are payment arrangements against an annual
            contract, not a separate monthly subscription.
          </li>
          <li>Asset allowances are combined across asset categories, not allocated per category.</li>
          <li>Web applications and work outside a package require separate scoping and quotation.</li>
          <li>
            Technical assessments require written authorisation and an agreed scope before work
            begins.
          </li>
          <li>
            No subscription includes 24/7 monitoring, guaranteed emergency response, formal
            certification or full infrastructure recovery.
          </li>
        </ul>

        <h2 id="intellectual-property">Intellectual property</h2>
        <p>
          The RADEVSEC name, logo, website design, text and other content are protected by
          applicable intellectual property laws. You may view and print pages for internal business
          evaluation. You may not copy, modify, republish, distribute or use the content commercially
          without prior written permission.
        </p>

        <h2 id="acceptable-use">Acceptable use</h2>
        <p>You must not use this website to:</p>
        <ul>
          <li>Attempt unauthorised access to any system, account or network.</li>
          <li>
            Test, scan or probe the security of this website or any RADEVSEC system without prior
            written authorisation.
          </li>
          <li>Introduce malware, harmful code or material designed to disrupt the site.</li>
          <li>Interfere with the availability or integrity of the website or its users.</li>
          <li>Collect data at scale through automated scraping without permission.</li>
          <li>Impersonate RADEVSEC or misrepresent an affiliation with the company.</li>
          <li>Use the site for unlawful purposes or in breach of applicable law.</li>
        </ul>

        <h2 id="disclaimers">Disclaimers</h2>
        <p>
          The website is provided on an “as is” and “as available” basis. We do not warrant that the
          site will be uninterrupted, error-free or free of harmful components, or that the
          information is complete or current.
        </p>
        <p>
          General guidance published on the website is not a substitute for a scoped security
          engagement, a formal audit or legal advice.
        </p>

        <h2 id="liability">Limitation of liability</h2>
        <p>
          To the extent permitted by applicable law, RADEVSEC is not liable for indirect,
          incidental or consequential loss arising from the use of, or inability to use, this
          website. Nothing in these terms excludes or limits liability that cannot lawfully be
          excluded or limited.
        </p>

        <h2 id="governing-law">Governing law</h2>
        <p>
          These terms are governed by the laws of Cameroon. Disputes are subject to the jurisdiction
          of the courts of Cameroon, unless applicable law requires otherwise. This position should
          be confirmed during legal review.
        </p>

        <h2 id="changes">Changes</h2>
        <p>
          We may update these terms as the website or services change. The revision date will be
          added when the terms are approved for publication.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          Questions about these terms can be sent through the <a href="/contact">contact form</a>.
          Official email and telephone details will be published once confirmed.
        </p>

        <Notice className="mt-10" title="Review notes for RADEVSEC">
          Before publication, confirm the legal entity name and registration details, the official
          contact address and email, the governing jurisdiction and dispute resolution position, and
          the liability wording appropriate to the services offered. This page is not legal advice.
        </Notice>
      </LegalPage>
    </>
  )
}
