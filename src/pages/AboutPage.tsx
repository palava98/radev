import { Check, Minus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ArrowLink } from '../components/ui/ArrowLink'
import { CtaSection } from '../components/ui/CtaSection'
import { Eyebrow } from '../components/ui/Eyebrow'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { values } from '../data/content'
import seoData from '../data/seo.json'

const seo = seoData.about

export function AboutPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="02"
        label="About RADEVSEC"
        title="A cybersecurity practice built around clarity and restraint."
        intro="RADEVSEC is a cybersecurity company based in Cameroon. We help organisations understand their security risks, protect their digital infrastructure and improve their posture through practical, structured work."
        aside={
          <dl className="grid grid-cols-2 gap-4 border-t border-line pt-4">
            <div>
              <dt className="meta">Base</dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">Cameroon</dd>
            </div>
            <div>
              <dt className="meta">Focus</dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Services and annual subscriptions
              </dd>
            </div>
          </dl>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Who we are"
            title="Security advice should be useful before it is impressive."
            description="Our purpose is to help organisations make informed security decisions — not to sell complexity or create dependence on unnecessary tools."
          />

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="space-y-4 text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
                <p>
                  RADEVSEC is a cybersecurity company serving organisations that need a clear,
                  practical view of their security risk. Our work covers assessment, awareness,
                  cloud security, incident response, threat intelligence and governance support.
                </p>
                <p>
                  Security is not only a technical problem. It affects operations, customer trust
                  and the decisions leadership has to make. We therefore present findings in two
                  forms: the technical evidence your team needs, and the business context your
                  decision-makers need.
                </p>
              </div>

              <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <Eyebrow>Mission</Eyebrow>
                  <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink">
                    To help organisations strengthen their cybersecurity through practical
                    assessments, security guidance and structured risk management.
                  </p>
                </div>
                <div>
                  <Eyebrow>Vision</Eyebrow>
                  <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink">
                    To become a trusted cybersecurity partner for organisations in Cameroon and
                    beyond.
                  </p>
                </div>
              </div>

              <ArrowLink to="/approach" className="mt-8">
                How we deliver engagements
              </ArrowLink>
            </div>

            <figure className="lg:col-span-5">
              <div className="border-t-2 border-brand">
                <picture>
                  <source srcSet="/images/office-corridor.webp" type="image/webp" />
                  <img
                    src="/images/office-corridor.jpg"
                    alt="A glass-walled corridor in a modern office building"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </picture>
              </div>
              <figcaption className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/60">
                Illustrative photography
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="02"
            label="Values"
            title="The standards we hold ourselves to."
            description="These values shape how engagements are scoped, delivered and reported. They are practical commitments, not decorative statements."
          />

          <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {values.map((value, index) => (
              <div key={value.name} className="border-t border-ink/15 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
                    {value.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-[1.7] text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="03"
            label="Operating context"
            title="Built for the realities of Cameroonian business."
            description="Our advice has to work in the environment an organisation actually operates, not in an idealised one."
            tone="dark"
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <blockquote className="border-l-2 border-brand pl-6 sm:pl-8 lg:col-span-7">
              <p className="font-serif text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.45] text-white/90">
                “Our services are tailored for the realities of businesses in Cameroon — from
                intermittent power and limited IT infrastructure to common gaps in cybersecurity
                awareness. RADEVSEC helps organisations strengthen their security posture while
                accounting for these operational challenges.”
              </p>
            </blockquote>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="meta text-white/35">What this means in practice</p>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {[
                  'Assessments planned around available infrastructure and connectivity.',
                  'Recommendations that account for power continuity and operational constraints.',
                  'Awareness content grounded in the threats employees encounter.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-relaxed text-white/65">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/40">
                We do not claim to guarantee uninterrupted business operations. The objective is
                to reduce avoidable risk within the conditions an organisation operates in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="04"
            label="Our position"
            title="Evidence before appearance."
            description="Trust in a security provider should come from clear work, not decoration. This principle governs what appears on this website."
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="meta">What we publish</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {[
                  'Service scope, inclusions and exclusions',
                  'Annual prices in XAF',
                  'Known limitations and dependencies',
                  'Contact routes that work',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-sm text-ink/80">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="meta">What we avoid</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {[
                  'Invented client stories or logos',
                  'Unverified certifications or partnerships',
                  'Performance statistics without evidence',
                  'Claims of 24/7 coverage or guaranteed response',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-sm text-muted">
                    <Minus aria-hidden="true" className="h-4 w-4 shrink-0 text-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 border-l-2 border-brand pl-5 font-serif text-xl italic leading-snug text-ink/70">
            If a claim cannot be supported, it does not belong on this website.
          </p>
        </div>
      </section>

      <CtaSection
        index="05"
        eyebrow="Work with RADEVSEC"
        title="Start with a clear conversation."
        description="Tell us about your organisation, your current concerns and the constraints you work within. We will use that conversation to establish whether a scoped engagement makes sense."
        secondaryLabel="Explore Our Services"
      />
    </>
  )
}
