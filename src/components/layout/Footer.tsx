import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  footerServiceLinks,
  legalNavigation,
  mainNavigation,
} from '../../data/navigation'
import { siteConfig } from '../../data/site'
import { Logo } from '../ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="border-t border-line bg-smoke">
        <div className="container-page flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
          <Logo imageClassName="h-12" />
          <p className="max-w-md font-serif text-[1.05rem] italic leading-snug text-ink/65">
            {siteConfig.tagline}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start text-xs font-semibold text-ink/60 transition-colors hover:text-ink sm:self-auto"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <div className="bg-charcoal text-white">
        <div className="container-page">
          <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="max-w-sm text-sm leading-[1.75] text-white/55">
                RADEVSEC provides practical cybersecurity services that help organisations
                identify vulnerabilities, manage digital risks and improve their security posture.
              </p>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                {siteConfig.supportingPhrase}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="lg:col-span-2">
              <p className="meta text-white/35">Company</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/" className="text-sm text-white/65 transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                {mainNavigation.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services navigation" className="lg:col-span-3">
              <p className="meta text-white/35">Services</p>
              <ul className="mt-4 space-y-2.5">
                {footerServiceLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[13px] leading-snug text-white/65 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <p className="meta text-white/35">Contact</p>
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="text-white/35">Website</p>
                  <a
                    href={siteConfig.url}
                    className="mt-1 inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
                    rel="noreferrer noopener"
                  >
                    {siteConfig.domain}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div>
                  <p className="text-white/35">Location</p>
                  <p className="mt-1 text-white/75">{siteConfig.contact.location}</p>
                </div>
                <div>
                  <p className="text-white/35">Enquiries</p>
                  <Link
                    to="/contact"
                    className="mt-1 inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
                  >
                    Contact form
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
              © {year} RADEVSEC. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNavigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-xs text-white/45 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
