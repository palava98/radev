import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/site'
import { ButtonLink } from './Button'
import { Eyebrow } from './Eyebrow'

type CtaSectionProps = {
  eyebrow?: string
  index?: string
  title?: string
  description?: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}

export function CtaSection({
  eyebrow = 'Next step',
  index = '08',
  title = 'Start with a conversation about your environment.',
  description = 'Tell us what you are trying to protect, what concerns you and where your current visibility is limited. We will use that conversation to establish whether a scoped engagement makes sense.',
  primaryLabel = 'Request a Consultation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Subscription Plans',
  secondaryTo = '/plans',
}: CtaSectionProps) {
  return (
    <section className="border-t border-white/10 bg-charcoal text-white">
      <div className="container-page">
        <div className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-8">
            <Eyebrow index={index} tone="dark">
              {eyebrow}
            </Eyebrow>
            <h2 className="display-2 mt-5 max-w-[21ch] text-white">{title}</h2>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-[1.75] text-white/60 sm:text-base">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to={primaryTo} showArrow>
                {primaryLabel}
              </ButtonLink>
              <ButtonLink to={secondaryTo} variant="inverse">
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="meta text-white/35">Contact</p>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-white/40">Website</p>
                <a
                  href={siteConfig.url}
                  className="mt-1 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-brand"
                  rel="noreferrer noopener"
                >
                  {siteConfig.domain}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
              <div>
                <p className="text-white/40">Location</p>
                <p className="mt-1 flex items-center gap-1.5 text-white">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
                  {siteConfig.contact.location}
                </p>
              </div>
              <div>
                <p className="text-white/40">Enquiries</p>
                <Link
                  to="/contact"
                  className="mt-1 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-brand"
                >
                  Use the contact form
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
