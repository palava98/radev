import { Check, Minus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { CtaSection } from '../components/ui/CtaSection'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import {
  approachSteps,
  commitments,
  engagementPrinciples,
  noGuarantees,
} from '../data/content'
import seoData from '../data/seo.json'

const seo = seoData.approach

export function ApproachPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="05"
        label="Our Approach"
        title="Authorised work. Clear findings. No surprises."
        intro="Security work is only useful when it is authorised, scoped and explained. Our methodology is designed to make each engagement predictable for the client and defensible for both parties."
        aside={
          <dl className="space-y-3 border-t border-line pt-4">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta">Authorisation</dt>
              <dd className="text-right text-sm font-medium text-ink">Written, before testing</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta">Scope</dt>
              <dd className="text-right text-sm font-medium text-ink">Defined and agreed</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta">Handling</dt>
              <dd className="text-right text-sm font-medium text-ink">Confidential by default</dd>
            </div>
          </dl>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Methodology"
            title="Seven stages, from first conversation to periodic review."
            description="The depth of each stage depends on the engagement. The sequence does not: scope and authorisation come before technical work, and reporting comes before recommendations are acted on."
          />

          <ol className="mt-12 border-t border-line lg:mt-16">
            {approachSteps.map((step) => (
              <li
                key={step.number}
                className="grid gap-3 border-b border-line py-7 lg:grid-cols-12 lg:gap-6"
              >
                <div className="flex gap-3 lg:col-span-4">
                  <span className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-brand">
                    {step.number}
                  </span>
                  <h3 className="text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm leading-[1.75] text-muted lg:col-span-5">{step.description}</p>
                <div className="lg:col-span-3">
                  <p className="meta">Output</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/70">{step.output}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="02"
            label="Engagement principles"
            title="Confidentiality and accuracy are part of the method."
            description="These principles are treated as part of the work, not as optional extras. They apply to technical engagements and to every subscription that includes assessment activity."
          />

          <ul className="mt-12 grid gap-x-10 md:grid-cols-2 lg:mt-16">
            {engagementPrinciples.map((principle) => (
              <li key={principle} className="flex gap-3 border-t border-ink/15 py-5">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span className="text-sm leading-relaxed text-ink/75">{principle}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="03"
            label="Scope, stated plainly"
            title="What we commit to — and what no assessment can guarantee."
            description="A clear engagement states its limits before work begins. We would rather explain these boundaries now than qualify the findings afterwards."
            tone="dark"
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="meta text-white/35">What we commit to</p>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {commitments.map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-relaxed text-white/70">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="meta text-white/35">What no assessment can guarantee</p>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {noGuarantees.map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-relaxed text-white/55">
                    <Minus aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 max-w-2xl border-l-2 border-brand pl-5 font-serif text-xl italic leading-snug text-white/65">
            If a limitation cannot be explained, the scope is not clear enough.
          </p>
        </div>
      </section>

      <CtaSection
        index="04"
        eyebrow="Apply the approach"
        title="A scoped engagement starts with a short conversation."
        description="Bring your current concerns, the systems involved and the constraints your team works within. We will explain what can be assessed, what cannot, and what the work would involve."
        secondaryLabel="Review Subscription Plans"
      />
    </>
  )
}
