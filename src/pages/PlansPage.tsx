import { AlertTriangle, Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/Button'
import { CtaSection } from '../components/ui/CtaSection'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Notice } from '../components/ui/Notice'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import {
  commercialNotes,
  comparisonRows,
  formatPrice,
  plans,
  type Plan,
} from '../data/plans'
import { cn } from '../lib/utils'
import seoData from '../data/seo.json'

const seo = seoData.plans

function PlanSheet({ plan, index }: { plan: Plan; index: number }) {
  const parent = plan.inherits
    ? plans.find((candidate) => candidate.name === plan.inherits)
    : undefined

  return (
    <section
      id={plan.slug}
      className="scroll-mt-28 border-t border-line py-14 first:border-t-0 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow index={String(index + 1).padStart(2, '0')}>{plan.name}</Eyebrow>
          <h2 className="display-2 mt-4 text-ink">{plan.name}</h2>
          <p className="mt-4 font-mono text-[1.5rem] leading-none tracking-[-0.03em] text-ink">
            {formatPrice(plan.price)}{' '}
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
              XAF / year
            </span>
          </p>
          <p className="mt-4 text-sm font-medium leading-relaxed text-ink/80">{plan.purpose}</p>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">{plan.summary}</p>
          <ButtonLink
            to={`/contact?plan=${plan.slug}`}
            variant="secondary"
            className="mt-6"
            showArrow
          >
            Discuss this plan
          </ButtonLink>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="meta">Included</h3>
              {parent ? (
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Everything in{' '}
                  <a
                    href={`#${parent.slug}`}
                    className="font-medium text-ink underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
                  >
                    {parent.name}
                  </a>
                  , plus:
                </p>
              ) : null}
              <ul className="mt-4 space-y-2.5">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13px] leading-[1.65] text-ink/75">
                    <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="meta">Not included</h3>
              <p className="mt-4 text-[13px] leading-[1.7] text-muted">{plan.excludes}</p>
              {plan.notes?.map((note) => (
                <Notice key={note} className="mt-4">
                  <span className="font-semibold text-ink">Note. </span>
                  {note}
                </Notice>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PlansPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="04"
        label="Subscription Plans"
        title="Five annual packages. Clear scope, stated in full."
        intro="All prices are in XAF and cover a twelve-month subscription. Each package builds on the one before it, so you can see exactly what is added at each level."
        tone="dark"
        aside={
          <dl className="space-y-4 border-t border-white/15 pt-4">
            <div>
              <dt className="meta text-white/35">Starting price</dt>
              <dd className="mt-1.5 font-mono text-lg text-white">
                800,000{' '}
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-white/45">
                  XAF / year
                </span>
              </dd>
            </div>
            <div>
              <dt className="meta text-white/35">Contract</dt>
              <dd className="mt-1.5 text-sm text-white/70">Annual subscription</dd>
            </div>
            <div>
              <dt className="meta text-white/35">Technical work</dt>
              <dd className="mt-1.5 text-sm text-white/70">
                Written authorisation before testing
              </dd>
            </div>
          </dl>
        }
      />

      <section className="border-b border-line bg-paper">
        <div className="container-page py-8 lg:py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="meta">Jump to a plan</p>
            <a
              href="#comparison"
              className="text-xs font-semibold text-ink underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
            >
              Compare all five
            </a>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
            {plans.map((plan, index) => (
              <a
                key={plan.slug}
                href={`#${plan.slug}`}
                className="group flex flex-col justify-between bg-paper p-4 transition-colors hover:bg-white last:col-span-2 sm:last:col-span-1"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-4 block text-sm font-semibold text-ink transition-colors group-hover:text-brand">
                  {plan.name}
                </span>
                <span className="mt-1 block font-mono text-[10px] tracking-[-0.01em] text-muted">
                  {formatPrice(plan.price)} XAF
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 lg:py-8">
        <div className="container-page">
          {plans.map((plan, index) => (
            <PlanSheet key={plan.slug} plan={plan} index={index} />
          ))}
        </div>
      </section>

      <section id="comparison" className="scroll-mt-28 border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="05"
            label="Comparison"
            title="Compare the five packages."
            description="Every package is annual. The table shows what changes at each level; it does not replace the detailed inclusions and exclusions above."
          />

          <p className="mt-6 text-xs text-muted lg:hidden">
            Scroll horizontally to compare all five plans.
          </p>

          <div className="table-scroll mt-4 overflow-x-auto border border-line">
            <table className="w-full min-w-[1080px] border-separate border-spacing-0 text-left">
              <caption className="sr-only">
                Comparison of RADEVSEC annual cybersecurity subscription plans
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-20 w-[190px] border-b border-r border-line bg-smoke p-4 align-bottom"
                  >
                    <span className="meta">Plan detail</span>
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.slug}
                      scope="col"
                      className="min-w-[168px] border-b border-line bg-smoke p-4 align-bottom"
                    >
                      <a
                        href={`#${plan.slug}`}
                        className="text-sm font-semibold text-ink hover:text-brand"
                      >
                        {plan.name}
                      </a>
                      <span className="mt-1 block font-mono text-[10px] tracking-[-0.01em] text-muted">
                        {formatPrice(plan.price)} XAF
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted">per year</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-b border-r border-line bg-white p-4 text-xs font-medium text-ink"
                  >
                    Annual price
                  </th>
                  {plans.map((plan) => (
                    <td
                      key={plan.slug}
                      className="border-b border-line bg-white p-4 font-mono text-[11px] text-ink"
                    >
                      {formatPrice(plan.price)} XAF / year
                    </td>
                  ))}
                </tr>
                {comparisonRows.map((row) => (
                  <tr key={row.key}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-b border-r border-line bg-white p-4 text-xs font-medium text-ink"
                    >
                      {row.label}
                    </th>
                    {plans.map((plan) => {
                      const value = plan.comparison[row.key]
                      return (
                        <td
                          key={plan.slug}
                          className={cn(
                            'border-b border-line bg-white p-4 text-[11.5px] leading-[1.55]',
                            value.startsWith('Not included')
                              ? 'text-muted/55'
                              : 'text-ink/75',
                          )}
                        >
                          {value}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
            Asset allowances are combined across all asset categories. Web applications require
            separate scoping. Additional assets and work outside a package require a separate
            quotation.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="06"
            label="Commercial terms"
            title="The conditions behind the prices."
            description="These terms apply to all five packages and should be read alongside the inclusions and exclusions above."
          />

          <div className="mt-10 grid gap-x-12 gap-y-0 border-t border-line lg:mt-14 lg:grid-cols-2">
            {commercialNotes.map((note, index) => (
              <div key={note} className="flex gap-4 border-b border-line py-5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-[13px] leading-[1.7] text-muted">{note}</p>
              </div>
            ))}
          </div>

          <Notice
            tone="warning"
            className="mt-8"
            icon={<AlertTriangle className="h-4 w-4" />}
            title="Annual contracts, not rolling monthly plans"
          >
            The prices above are annual subscription prices. Any monthly instalment arrangement is
            a payment method against that annual contract, not a separate monthly subscription.
            Instalment availability and terms must be confirmed in writing before an engagement
            begins.
          </Notice>
        </div>
      </section>

      <CtaSection
        index="07"
        eyebrow="Choose a starting point"
        title="Need help choosing between packages?"
        description="Tell us the size of your environment, your current priorities and the level of reporting your organisation needs. We will point you to the most sensible starting point — even if it is the smallest one."
        secondaryLabel="Review Our Services"
      />
    </>
  )
}
