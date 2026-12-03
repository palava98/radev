import type { ReactNode } from 'react'
import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/site'
import { Notice } from '../ui/Notice'
import { PageHeader } from '../ui/PageHeader'

type LegalPageProps = {
  index: string
  label: string
  title: string
  intro: string
  sections: { id: string; label: string }[]
  children: ReactNode
}

export function LegalPage({ index, label, title, intro, sections, children }: LegalPageProps) {
  return (
    <>
      <PageHeader index={index} label={label} title={title} intro={intro} />

      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                {siteConfig.legalReviewPending ? (
                  <Notice
                    tone="warning"
                    icon={<FileText className="h-4 w-4" />}
                    title="Draft for legal review"
                  >
                    This page is a working draft. It must be reviewed and approved by a qualified
                    legal adviser before publication. It is not legal advice.
                  </Notice>
                ) : null}

                <nav aria-label="On this page" className="mt-8 hidden lg:block">
                  <p className="meta">On this page</p>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-[12.5px] leading-snug text-muted transition-colors hover:text-ink"
                        >
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="prose-legal">{children}</div>

              <div className="mt-12 border-t border-line pt-6">
                <p className="text-xs leading-relaxed text-muted/70">
                  Review status: pending legal review. For questions about this page, use the{' '}
                  <Link
                    to="/contact"
                    className="text-ink underline decoration-brand/50 underline-offset-2 hover:decoration-brand"
                  >
                    contact form
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
