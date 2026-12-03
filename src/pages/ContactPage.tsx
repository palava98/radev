import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ContactForm } from '../components/forms/ContactForm'
import { ArrowLink } from '../components/ui/ArrowLink'
import { PageHeader } from '../components/ui/PageHeader'
import { siteConfig } from '../data/site'
import seoData from '../data/seo.json'

const seo = seoData.contact

export function ContactPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="07"
        label="Contact"
        title="Talk to RADEVSEC about your security priorities."
        intro="Use the form to describe your organisation and what you need. We will use the details you provide to respond to your enquiry."
        aside={
          <dl className="space-y-3 border-t border-line pt-4">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta">Website</dt>
              <dd>
                <a
                  href={siteConfig.url}
                  className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-brand"
                  rel="noreferrer noopener"
                >
                  {siteConfig.domain}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta">Location</dt>
              <dd className="flex items-center gap-1.5 text-sm font-medium text-ink">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
                {siteConfig.contact.location}
              </dd>
            </div>
          </dl>
        }
      />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="meta">Send an enquiry</p>
              <h2 className="display-2 mt-4 max-w-[18ch] text-ink">Tell us what you need to protect.</h2>
              <p className="mt-4 max-w-xl text-[0.9375rem] leading-[1.75] text-muted">
                A short description is enough to start. Include the systems involved, your main
                concern and any constraints that affect how work can be delivered.
              </p>

              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="bg-charcoal p-6 text-white sm:p-8">
                <p className="meta text-white/35">Direct contact</p>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className="text-xs text-white/40">Website</dt>
                    <dd className="mt-1">
                      <a
                        href={siteConfig.url}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-brand"
                        rel="noreferrer noopener"
                      >
                        {siteConfig.domain}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/40">Location</dt>
                    <dd className="mt-1 text-sm text-white/80">{siteConfig.contact.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/40">Telephone</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm text-white/55">
                      Pending confirmation
                      <span className="border border-white/15 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/35">
                        Not yet published
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/40">Email</dt>
                    <dd className="mt-1 text-sm text-white/55">Pending confirmation</dd>
                  </div>
                </dl>

                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/35">
                  Official telephone and email addresses will be published once confirmed. Until
                  then, please use the form.
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="meta text-white/35">What happens next</p>
                  <ol className="mt-4 space-y-4">
                    {[
                      'We review your enquiry and the details you provide.',
                      'We respond using the contact details you supplied.',
                      'If relevant, we arrange a scoping conversation.',
                    ].map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm leading-relaxed text-white/65">
                        <span className="font-mono text-[10px] tracking-[0.12em] text-brand">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-6 border border-line p-5">
                <p className="text-sm font-semibold text-ink">Prefer to review first?</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Service details and package inclusions are set out in full before any
                  conversation.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/services"
                    className="text-xs font-semibold text-ink underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
                  >
                    Review our services
                  </Link>
                  <Link
                    to="/plans"
                    className="text-xs font-semibold text-ink underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
                  >
                    Compare subscription plans
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <p className="meta">What to include</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The systems or services involved, your main concern and any access constraints.
              </p>
            </div>
            <div>
              <p className="meta">What not to send</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Passwords, access keys, personal data or sensitive system details.
              </p>
            </div>
            <div>
              <p className="meta">Privacy</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Your details are used to respond to your enquiry. Read the{' '}
                <Link
                  to="/privacy"
                  className="text-ink underline decoration-brand/50 underline-offset-2 hover:decoration-brand"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-smoke py-12">
        <div className="container-page flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="meta">Not sure which service fits?</p>
            <p className="mt-2 font-serif text-xl italic text-ink/70">
              Start with the environment, not the product.
            </p>
          </div>
          <ArrowLink to="/approach">Read how engagements are scoped</ArrowLink>
        </div>
      </section>
    </>
  )
}
