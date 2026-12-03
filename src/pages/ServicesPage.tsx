import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ArrowLink } from '../components/ui/ArrowLink'
import { CtaSection } from '../components/ui/CtaSection'
import { Notice } from '../components/ui/Notice'
import { PageHeader } from '../components/ui/PageHeader'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { services } from '../data/services'
import { cn } from '../lib/utils'
import seoData from '../data/seo.json'

const seo = seoData.services

export function ServicesPage() {
  const [activeId, setActiveId] = useState(services[0].id)

  useEffect(() => {
    const sections = services
      .map((service) => document.getElementById(service.id))
      .filter((element): element is HTMLElement => element !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="03"
        label="Services"
        title="Security services, scoped and reported with care."
        intro="Each service below states what it is, why it matters, what RADEVSEC delivers and what outcomes you can reasonably expect. Scope limits are stated alongside the work."
        tone="dark"
        aside={
          <div className="border-t border-white/15 pt-4">
            <p className="meta text-white/35">Engagement note</p>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              Every technical assessment requires written authorisation and an agreed scope.
            </p>
            <ArrowLink to="/contact" tone="dark" className="mt-4">
              Discuss your scope
            </ArrowLink>
          </div>
        }
      />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="meta">On this page</p>
                <nav aria-label="Service sections" className="mt-4">
                  <ul className="grid grid-cols-2 gap-x-5 border-t border-line lg:grid-cols-1">
                    {services.map((service) => {
                      const isActive = activeId === service.id
                      return (
                        <li key={service.id} className="border-b border-line">
                          <a
                            href={`#${service.id}`}
                            aria-current={isActive ? 'true' : undefined}
                            className={cn(
                              'flex gap-2 py-3 text-[11px] leading-snug transition-colors lg:text-[12.5px]',
                              isActive
                                ? 'text-brand'
                                : 'text-muted hover:text-ink',
                            )}
                          >
                            <span
                              className={cn(
                                'font-mono text-[9px] tracking-[0.1em]',
                                isActive ? 'text-brand' : 'text-muted/50',
                              )}
                            >
                              {service.number}
                            </span>
                            <span>{service.shortTitle}</span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </nav>

                <div className="mt-8 hidden border border-line p-4 lg:block">
                  <p className="text-sm font-semibold text-ink">Not sure where to start?</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    A short scoping conversation can establish which service fits your current
                    need.
                  </p>
                  <ArrowLink to="/contact" className="mt-4">
                    Request a consultation
                  </ArrowLink>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              {services.map((service) => (
                <section
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-brand">
                      {service.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="display-3 max-w-[22ch] text-ink">{service.title}</h2>
                        <ServiceIcon
                          name={service.icon}
                          className="mt-1 hidden shrink-0 text-brand sm:block"
                        />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="meta">What it is</h3>
                      <p className="mt-3 text-[0.9375rem] leading-[1.75] text-muted">
                        {service.whatItIs}
                      </p>
                    </div>
                    <div>
                      <h3 className="meta">Why it matters</h3>
                      <p className="mt-3 text-[0.9375rem] leading-[1.75] text-muted">
                        {service.whyItMatters}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                    <div>
                      <h3 className="meta">What we deliver</h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[13px] leading-[1.65] text-ink/75">
                            <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="meta">Expected outcomes</h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.outcomes.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[13px] leading-[1.65] text-ink/75">
                            <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 bg-brand" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Notice className="mt-8" tone="neutral">
                    <span className="font-semibold text-ink">Scope note. </span>
                    {service.scopeNote}
                  </Notice>

                  {service.id === 'vulnerability-assessment-penetration-testing' ? (
                    <div className="mt-8 border border-line bg-smoke p-5 sm:p-6">
                      <p className="meta">The distinction</p>
                      <div className="mt-4 grid gap-6 sm:grid-cols-2">
                        <div>
                          <h3 className="text-sm font-semibold text-ink">Vulnerability assessment</h3>
                          <p className="mt-2 text-[13px] leading-relaxed text-muted">
                            Identifies and validates known weaknesses across an agreed estate. It
                            is broad, repeatable and suited to regular tracking.
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-ink">Penetration testing</h3>
                          <p className="mt-2 text-[13px] leading-relaxed text-muted">
                            Attempts to exploit specific weaknesses in a controlled way to show
                            what an attacker could achieve. It is a separate, targeted engagement.
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                        Subscriptions include vulnerability assessments. Full penetration testing
                        is not included in any package and is quoted separately.
                      </p>
                    </div>
                  ) : null}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        index="09"
        eyebrow="Scope an engagement"
        title="Tell us what needs protecting."
        description="Describe the systems, concerns and constraints you are working with. We will respond with a clear view of the service that fits and the information needed to scope it properly."
        secondaryLabel="Compare Subscription Plans"
      />
    </>
  )
}
