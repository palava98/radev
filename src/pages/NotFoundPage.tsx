import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/Button'
import { Eyebrow } from '../components/ui/Eyebrow'

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found | RADEVSEC"
        description="The page you requested could not be found on the RADEVSEC website."
        path="/404"
        noindex
      />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>404</Eyebrow>
              <h1 className="display-1 mt-6 max-w-[16ch] text-ink">This page is not available.</h1>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.7] text-muted">
                The address may have changed, or the page may never have existed. Use the links
                below to continue.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/" showArrow>
                  Return to Home
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary">
                  Contact RADEVSEC
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-3 lg:col-start-10">
              <p className="meta">Useful links</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {[
                  { label: 'Services', to: '/services' },
                  { label: 'Subscription plans', to: '/plans' },
                  { label: 'Our approach', to: '/approach' },
                  { label: 'Insights', to: '/insights' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="block py-3 text-sm text-ink/75 transition-colors hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
