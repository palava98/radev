import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ArrowLink } from '../components/ui/ArrowLink'
import { ButtonLink } from '../components/ui/Button'
import { CtaSection } from '../components/ui/CtaSection'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SectionHeading } from '../components/ui/SectionHeading'
import { homeApproach, whyRadevsec } from '../data/content'
import { plans, formatPrice } from '../data/plans'
import { services } from '../data/services'
import seoData from '../data/seo.json'

const seo = seoData.home

export function HomePage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="container-page">
          <div className="grid lg:grid-cols-12">
            <div className="py-14 sm:py-16 lg:col-span-7 lg:py-24 lg:pr-10 xl:pr-16">
              <Eyebrow tone="dark">Cybersecurity advisory — Cameroon</Eyebrow>

              <h1 className="display-1 mt-6 text-white">
                Protecting Your Business.
                <span className="block">
                  Securing Your Future<span className="text-brand">.</span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7] text-white/65">
                RADEVSEC provides practical cybersecurity services that help businesses
                identify vulnerabilities, manage digital risks and strengthen the security of
                their technology environments.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/services" showArrow>
                  Explore Our Services
                </ButtonLink>
                <ButtonLink to="/contact" variant="inverse">
                  Request a Consultation
                </ButtonLink>
              </div>

              <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-5">
                {[
                  ['01', 'Structured assessments'],
                  ['02', 'Written authorisation'],
                  ['03', 'Clear reporting'],
                ].map(([number, label]) => (
                  <div key={number}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-brand">
                      {number}
                    </dt>
                    <dd className="mt-2 text-[12px] leading-snug text-white/55">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative -mx-5 min-h-[340px] sm:-mx-8 sm:min-h-[420px] lg:col-span-5 lg:mx-0 lg:min-h-0">
              <picture>
                <source srcSet="/images/hero-architecture.webp" type="image/webp" />
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Modern glass office building at dusk"
                  width={1200}
                  height={1500}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </picture>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
              />
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/55">
                    RADEVSEC
                  </p>
                  <p className="mt-2 max-w-[24ch] font-serif text-lg italic leading-snug text-white sm:text-xl">
                    Cybersecurity. Clarity. Confidence.
                  </p>
                </div>
                <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-white/25 sm:inline-flex">
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-white/70" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Service areas" className="border-b border-line bg-paper">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group flex min-h-[104px] flex-col justify-between bg-paper p-4 transition-colors duration-200 hover:bg-white sm:min-h-[116px] sm:p-5"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                  {service.number}
                </span>
                <span className="mt-5 flex items-start justify-between gap-2 text-[13px] font-medium leading-snug text-ink">
                  {service.shortTitle}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-colors duration-200 group-hover:text-brand"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Introduction"
            title="Practical security, clearly explained."
            description="RADEVSEC helps organisations understand their cybersecurity risks, protect their digital infrastructure and improve their security posture through practical, structured and professional security services."
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="max-w-[30ch] font-serif text-[clamp(1.55rem,2.5vw,2.15rem)] leading-[1.35] tracking-[-0.01em] text-ink">
                Security work should leave you with a clearer view of your exposure — and a
                realistic path forward.
              </p>
              <div className="mt-7 max-w-2xl space-y-4 text-[0.9375rem] leading-[1.8] text-muted sm:text-base">
                <p>
                  We scope engagements in writing, work within agreed boundaries and report in
                  language that technical and management teams can both use. Recommendations are
                  designed around the environment you actually operate, including the constraints
                  that come with it.
                </p>
                <p>
                  RADEVSEC is based in Cameroon and serves organisations locally and
                  internationally. Our work is built around evidence, confidentiality and a clear
                  explanation of what was and was not tested.
                </p>
              </div>
              <ArrowLink to="/about" className="mt-7">
                More about RADEVSEC
              </ArrowLink>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-line pt-6">
                <p className="meta">How we work</p>
                <ul className="mt-5 divide-y divide-line border-b border-line">
                  {[
                    'Written authorisation before testing',
                    'Defined scope and exclusions',
                    'Confidential handling of findings',
                    'Reporting for technical and management audiences',
                  ].map((item, index) => (
                    <li key={item} className="flex gap-4 py-4">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-brand">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-snug text-ink/75">{item}</span>
                    </li>
                  ))}
                </ul>
                <ArrowLink to="/approach" className="mt-6">
                  See our approach
                </ArrowLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="02"
            label="Services"
            title="Security services built around evidence and scope."
            description="Eight service areas cover assessment, awareness, cloud, response and governance. Each can be engaged separately or as part of an annual subscription."
            action={<ArrowLink to="/services">Explore all services</ArrowLink>}
          />

          <div className="mt-10 border-t border-ink/15 lg:mt-14">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group grid gap-2 border-b border-ink/15 py-6 transition-colors duration-200 hover:bg-white/60 md:grid-cols-12 md:items-baseline md:gap-6 md:px-3"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand md:col-span-1">
                  {service.number}
                </span>
                <div className="flex items-start justify-between gap-4 md:col-span-4 md:block">
                  <h3 className="text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-brand">
                    {service.shortTitle}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-muted md:hidden"
                  />
                </div>
                <p className="text-sm leading-relaxed text-muted md:col-span-5">
                  {service.summary}
                </p>
                <span className="hidden justify-end md:col-span-2 md:flex">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="03"
            label="Why RADEVSEC"
            title="What you can expect from the work."
            description="Engagements are built around useful findings, clear reporting and recommendations your team can act on. We do not rely on certification claims or invented benchmarks."
            tone="dark"
          />

          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {whyRadevsec.map((item, index) => (
              <div key={item.title} className="bg-ink p-6 lg:p-8">
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 text-[1.05rem] font-semibold tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-white/55">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-lg italic text-white/50">
              Cybersecurity. Clarity. Confidence.
            </p>
            <ArrowLink to="/approach" tone="dark">
              Read the full approach
            </ArrowLink>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="04"
            label="Our approach"
            title="A process you can follow."
            description="Five steps take an engagement from understanding to improvement. The full methodology adds authorisation, evidence collection and reporting detail."
            action={<ArrowLink to="/approach">Read the full approach</ArrowLink>}
          />

          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-5">
            {homeApproach.map((step) => (
              <li key={step.number} className="border-t border-ink/15 pt-5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                  {step.number}
                </span>
                <h3 className="mt-4 text-[0.95rem] font-semibold leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="05"
            label="Subscription plans"
            title="Annual packages, stated in full."
            description="Five subscriptions build from awareness training to governance and risk oversight. Prices are annual and quoted in XAF."
            action={<ArrowLink to="/plans">Compare all plans</ArrowLink>}
          />

          <div className="mt-10 border-t border-ink/15 lg:mt-14">
            {plans.map((plan, index) => (
              <Link
                key={plan.slug}
                to={`/plans#${plan.slug}`}
                className="group grid gap-2 border-b border-ink/15 py-5 transition-colors duration-200 hover:bg-white/60 md:grid-cols-12 md:items-center md:gap-6 md:px-3"
              >
                <div className="flex items-baseline gap-3 md:col-span-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-brand">
                    {plan.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted md:col-span-5">{plan.purpose}</p>
                <p className="font-mono text-[12px] tracking-[-0.01em] text-ink md:col-span-3 md:text-right">
                  {formatPrice(plan.price)}{' '}
                  <span className="text-[10px] uppercase tracking-[0.08em] text-muted">
                    XAF / year
                  </span>
                </p>
                <span className="hidden justify-end md:col-span-2 md:flex">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-xs leading-relaxed text-muted">
              Monthly instalments, where offered, are payment arrangements against an annual
              contract. All technical assessments require written authorisation and an agreed
              scope.
            </p>
            <ButtonLink to="/plans" variant="secondary" showArrow>
              View full comparison
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaSection index="06" eyebrow="Next step" secondaryLabel="Explore Our Services" />
    </>
  )
}
