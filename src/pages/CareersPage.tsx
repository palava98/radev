import { ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { CareerApplicationForm } from '../components/forms/CareerApplicationForm'
import { ButtonLink } from '../components/ui/Button'
import { CtaSection } from '../components/ui/CtaSection'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Notice } from '../components/ui/Notice'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { careerFaqs, careerRoles, careerValues, recruitmentStages } from '../data/careers'
import seoData from '../data/seo.json'

const seo = seoData.careers

export function CareersPage() {
  const [searchParams] = useSearchParams()
  const selectedRole = searchParams.get('role')

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} type="website" />

      <PageHeader
        index="07"
        label="Careers"
        title={
          <>
            <span className="block">BUILD WITH US.</span>
            <span className="mt-3 block">PROTECT WHAT MATTERS.</span>
          </>
        }
        titleClassName="max-w-[22ch] leading-[1.08]"
        intro={
          <>
            <p>
              RadevSec is building a cybersecurity company focused on protecting businesses,
              strengthening digital resilience, and developing technology that makes security
              measurable.
            </p>
            <p className="mt-4">
              We are looking for capable, driven people who want to contribute to building
              something meaningful from the ground up.
            </p>
          </>
        }
        tone="dark"
        aside={
          <div className="border-t border-white/15 pt-4">
            <p className="meta text-white/35">Current focus</p>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Services, software, and measurable security management.
            </p>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/careers#opportunities" variant="light" showArrow>
            Explore Opportunities
          </ButtonLink>
          <ButtonLink to={`/careers${selectedRole ? `?role=${encodeURIComponent(selectedRole)}` : ''}#application`} variant="inverse">
            Apply to Join Us
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Build with RadevSec"
            title="Three connected parts of one company."
            description="RadevSec brings together professional cybersecurity services, proprietary technology, and measurable security management for businesses."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3 lg:mt-16">
            {[
              ['01', 'Professional cybersecurity services', 'Authorised assessments, security guidance, and practical support for organisations.'],
              ['02', 'Proprietary software and technology', 'Tools and products that support the delivery of security services and long-term product strategy.'],
              ['03', 'Measurable security management', 'Clearer visibility into security work, priorities, progress, and decisions.'],
            ].map(([number, title, description]) => (
              <div key={number} className="bg-paper p-6 lg:p-8">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">{number}</span>
                <h2 className="mt-7 text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">{title}</h2>
                <p className="mt-3 text-sm leading-[1.7] text-muted">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
            Joining RadevSec means contributing to the development of a growing company, its
            services, products, internal processes, and customer relationships. We are looking for
            capable, driven people who want to contribute to building something meaningful from the
            ground up.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="02"
            label="Why join RadevSec?"
            title="Responsibility with a practical purpose."
            description="This is an early-stage environment. The work will require initiative, learning, and a willingness to contribute beyond a narrow job description."
          />
          <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:mt-16">
            {careerValues.map((value, index) => (
              <div key={value.title} className="border-t border-ink/15 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-brand">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="text-[1.05rem] font-semibold text-ink">{value.title}</h2>
                </div>
                <p className="mt-3 max-w-md text-sm leading-[1.7] text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="03"
            label="Who we are looking for"
            title="Capability, integrity, and the willingness to improve."
            description="Formal degrees and professional certifications are welcome but are not mandatory where practical competence can be demonstrated."
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:mt-16">
            <div className="lg:col-span-7">
              <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
                {[
                  'Practical competence',
                  'Initiative and problem-solving',
                  'Professional integrity',
                  'Accountability',
                  'Clear communication',
                  'Collaboration and adaptability',
                  'Willingness to learn and improve',
                ].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-4 text-sm text-ink/80">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Notice className="lg:col-span-4 lg:col-start-9" title="Demonstrated ability matters">
              Applications should make it possible to understand what you can do. Projects,
              practical exercises, writing, portfolios, and clear examples can all help us assess
              capability.
            </Notice>
          </div>
        </div>
      </section>

      <section id="opportunities" className="scroll-mt-28 border-y border-line bg-charcoal py-20 text-white lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="04"
            label="Open opportunities"
            title="Bring your strengths to the work."
            description="Review the focus and expectations for each opportunity. Every application is handled through the secure application form below."
            tone="dark"
          />
          <div className="mt-12 space-y-6 lg:mt-16">
            {careerRoles.map((role, index) => (
              <article key={role.slug} className="border border-white/15 bg-white/[0.03] p-6 sm:p-8 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <Eyebrow tone="dark" index={String(index + 1).padStart(2, '0')}>Opportunity</Eyebrow>
                    <h2 className="display-3 mt-5 max-w-[18ch] text-white">{role.title}</h2>
                    <p className="mt-4 text-sm leading-[1.7] text-white/60">{role.purpose}</p>
                    <Link
                      to={`/careers?role=${encodeURIComponent(role.title)}#application`}
                      className="group mt-6 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-semibold text-white hover:border-brand hover:text-brand"
                    >
                      Apply for This Role
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                    <div>
                      <h3 className="meta text-white/40">Key responsibilities</h3>
                      <ul className="mt-4 space-y-2.5">
                        {role.responsibilities.map((item) => <li key={item} className="flex gap-2.5 text-[13px] leading-[1.6] text-white/65"><span className="mt-2 h-1 w-1 shrink-0 bg-brand" />{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="meta text-white/40">Desired capabilities</h3>
                      <ul className="mt-4 space-y-2.5">
                        {role.capabilities.map((item) => <li key={item} className="flex gap-2.5 text-[13px] leading-[1.6] text-white/65"><Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="05"
            label="Recruitment process"
            title="A clear process, from application to agreement."
            description="The exact sequence may vary by opportunity, but expectations and engagement terms are discussed transparently before any work begins."
          />
          <ol className="mt-12 grid gap-8 border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {recruitmentStages.map((stage, index) => (
              <li key={stage} className="border-b border-line pt-5 pb-6">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="mt-4 text-[1.05rem] font-semibold text-ink">{stage}</h2>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading index="06" label="Important disclosure" title="Understand the stage we are in." description="RadevSec is building its operational capacity and customer base. We want candidates to make decisions with a realistic understanding of that context." />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:mt-16">
            <div className="border-l-2 border-brand pl-6 lg:col-span-8">
              <p className="font-serif text-[clamp(1.45rem,2.5vw,2.1rem)] leading-[1.4] text-ink">
                RadevSec is an early-stage company building its operational capacity and customer
                base. At this stage, revenue and customer engagements are not guaranteed.
              </p>
            </div>
            <div className="space-y-4 text-sm leading-[1.75] text-muted lg:col-span-4">
              <p>Candidates should understand that engagement arrangements, availability, responsibilities, and compensation expectations will be discussed transparently before any work begins.</p>
              <p>RadevSec does not offer equity or ownership as part of this recruitment process. No candidate should be expected to begin productive work without a clear, mutually agreed written engagement arrangement.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="application" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading index="07" label="Apply to join us" title="Tell us what you can contribute." description="Complete the form and attach your CV. The selected role is filled automatically when you apply from an opportunity above." />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <CareerApplicationForm />
            </div>
            <aside className="lg:col-span-3 lg:col-start-10">
              <div className="border-t border-line pt-5 lg:sticky lg:top-28">
                <p className="meta">Before you submit</p>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-muted">
                  <li>Review your contact information.</li>
                  <li>Attach a PDF or DOCX CV.</li>
                  <li>Do not include passwords or access keys.</li>
                  <li>Use the Privacy Policy link to understand recruitment data processing.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading index="08" label="Frequently asked questions" title="A few practical answers." />
          <div className="mt-10 divide-y divide-line border-t border-line lg:mt-14">
            {careerFaqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.05rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0 text-brand transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection index="09" eyebrow="Start a conversation" title="Have a question before applying?" description="Use the contact page if you need to ask about an opportunity or the application process before submitting your details." primaryLabel="Contact RadevSec" primaryTo="/contact" secondaryLabel="Return to Services" secondaryTo="/services" />
    </>
  )
}
