import { Seo } from '../components/Seo'
import { LegalPage } from '../components/layout/LegalPage'
import { Notice } from '../components/ui/Notice'
import seoData from '../data/seo.json'

const seo = seoData.privacy

const sections = [
  { id: 'who-we-are', label: 'Who this policy covers' },
  { id: 'information-we-collect', label: 'Information we collect' },
  { id: 'how-we-use', label: 'How we use information' },
  { id: 'recruitment-information', label: 'Recruitment information' },
  { id: 'legal-basis', label: 'Legal basis' },
  { id: 'sharing', label: 'Sharing and disclosure' },
  { id: 'transfers', label: 'International transfers' },
  { id: 'retention', label: 'Retention' },
  { id: 'security', label: 'Security' },
  { id: 'rights', label: 'Your rights' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
]

export function PrivacyPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />
      <LegalPage
        index="08"
        label="Privacy Policy"
        title="How this website handles personal information."
        intro="This policy explains what information is collected through the RADEVSEC website, why it is used and the choices available to you."
        sections={sections}
      >
        <h2 id="who-we-are">Who this policy covers</h2>
        <p>
          This policy applies to the RADEVSEC website at{' '}
          <a href="https://www.radev.online">https://www.radev.online</a>. RADEVSEC is responsible for the
          personal information described in this policy.
        </p>
        <p>
          The company’s registered legal name, registration details and official business address
          have not been supplied for publication. These details must be added before this policy is
          published.
        </p>

        <h2 id="information-we-collect">Information we collect</h2>
        <p>When you submit the contact form, we collect:</p>
        <ul>
          <li>Your name.</li>
          <li>Your business email address.</li>
          <li>Your organisation name.</li>
          <li>The subject of your enquiry.</li>
          <li>The content of your message.</li>
          <li>A record of your consent to be contacted.</li>
          <li>The subscription plan you indicate an interest in, where applicable.</li>
        </ul>
        <p>
          Our hosting and security providers may also process technical information such as your IP
          address, browser type and request metadata in order to deliver and protect the website.
        </p>
        <p>
          The website does not currently provide user accounts, online payments or a newsletter.
          We do not knowingly collect information from children.
        </p>

        <h2 id="how-we-use">How we use information</h2>
        <ul>
          <li>To respond to your enquiry and communicate with you about it.</li>
          <li>To understand which services or subscription plans are relevant to your request.</li>
          <li>To maintain reasonable business records of enquiries.</li>
          <li>To protect the website against abuse, spam and security threats.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do not use contact form details for marketing without a separate, clear permission.
        </p>

        <h2 id="recruitment-information">Recruitment information</h2>
        <p>
          If you apply for an opportunity through the Careers page, we collect the information,
          application responses and documents you submit for recruitment and application-review
          purposes. CVs and supporting documents are stored in private application storage and are
          not placed in a publicly accessible website directory.
        </p>
        <p>
          Recruitment applications are retained only for as long as needed for the relevant
          recruitment process and reasonable recruitment records. The retention period and access
          arrangements must be confirmed during legal review.
        </p>

        <h2 id="legal-basis">Legal basis</h2>
        <p>
          Where required by applicable law, we rely on your consent when you submit the contact
          form, and on our legitimate interest in responding to business enquiries and protecting
          the website. The legal basis applicable in a particular jurisdiction must be confirmed as
          part of legal review.
        </p>

        <h2 id="sharing">Sharing and disclosure</h2>
        <p>
          We may share information with service providers that support website hosting, security
          and email delivery. These providers process information on our behalf and only for the
          purposes described in this policy. We may also disclose information where required by
          law, or to protect our rights and the security of our systems.
        </p>
        <p>We do not sell personal information.</p>

        <h2 id="transfers">International transfers</h2>
        <p>
          Website hosting and email delivery may involve processing outside Cameroon. The final
          policy should identify the providers involved and the safeguards that apply to those
          transfers.
        </p>

        <h2 id="retention">Retention</h2>
        <p>
          We keep enquiry information only for as long as needed to respond and to maintain
          reasonable business records, after which it is deleted or anonymised. Specific retention
          periods must be confirmed before publication.
        </p>

        <h2 id="security">Security</h2>
        <p>
          We use access controls and encrypted connections to protect information submitted through
          this website. No method of transmission or storage over the internet is completely
          secure, and we cannot guarantee absolute security.
        </p>
        <p>
          Please do not send passwords, access keys or sensitive personal data through the contact
          form.
        </p>

        <h2 id="rights">Your rights</h2>
        <p>
          Depending on the law that applies to you, you may have the right to request access to your
          personal information, ask for corrections, request deletion, object to certain processing
          or withdraw consent. To make a request, use the contact form.
        </p>
        <p>
          You may also have the right to complain to a competent data protection authority. The
          relevant authority and the process for complaints should be confirmed during legal review.
        </p>

        <h2 id="cookies">Cookies</h2>
        <p>
          The website uses no advertising or analytics cookies. Strictly necessary security cookies
          may be set by our hosting provider. See the <a href="/cookies">Cookie Policy</a> for
          details.
        </p>

        <h2 id="changes">Changes</h2>
        <p>
          We may update this policy as the website or our services change. The revision date will be
          added when the policy is approved for publication.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          Questions about this policy can be sent through the{' '}
          <a href="/contact">contact form</a>. Official email and telephone details will be
          published once confirmed.
        </p>

        <Notice className="mt-10" title="Review notes for RADEVSEC">
          Before publication, confirm the legal entity name and registration details, the official
          contact address and email, the hosting and email delivery providers, retention periods,
          international transfer safeguards and the competent data protection authority. This page
          is not legal advice.
        </Notice>
      </LegalPage>
    </>
  )
}
