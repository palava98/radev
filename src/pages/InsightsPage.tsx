import { FileText } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ArrowLink } from '../components/ui/ArrowLink'
import { ButtonLink } from '../components/ui/Button'
import { CtaSection } from '../components/ui/CtaSection'
import { Notice } from '../components/ui/Notice'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { editorialStandards, insightCategories } from '../data/content'
import seoData from '../data/seo.json'

const seo = seoData.insights

export function InsightsPage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'website'}
      />

      <PageHeader
        index="06"
        label="Resources / Insights"
        title="Practical cybersecurity guidance, without the noise."
        intro="A knowledge section for organisations that need clear explanations of security issues, not alarmist headlines. Articles are being prepared and will be published here with a category and date."
        aside={
          <div className="border-t border-line pt-4">
            <p className="meta">Editorial status</p>
            <p className="mt-2 text-sm font-medium text-ink">In preparation</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              No articles have been published yet.
            </p>
          </div>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="01"
            label="Editorial note"
            title="The section is being built before it is filled."
            description="We would rather publish nothing than publish undated, unreviewed or invented material. The layout below is a working template, clearly marked as such."
          />

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12">
            <Notice
              className="lg:col-span-7"
              icon={<FileText className="h-5 w-5" />}
              title="No articles published yet"
            >
              This page currently provides the structure for the RADEVSEC knowledge section. The
              article layout is available for review as a template and is excluded from search
              engines. It is not presented as published guidance.
            </Notice>

            <div className="flex items-start lg:col-span-4 lg:col-start-9">
              <ButtonLink to="/insights/article-template" variant="secondary" showArrow>
                View article layout
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-smoke py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="02"
            label="Coverage areas"
            title="Six areas we intend to cover."
            description="The categories define the editorial scope. They do not represent published articles or a publication schedule."
          />

          <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {insightCategories.map((category, index) => (
              <div key={category.name} className="border-t border-ink/15 pt-5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
                  {category.name}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-muted">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="03"
            label="Publication standards"
            title="What you can expect when articles appear."
            description="These standards apply to every article published in this section."
          />

          <ul className="mt-10 grid gap-x-10 border-t border-line md:grid-cols-2 lg:mt-14">
            {editorialStandards.map((standard) => (
              <li key={standard} className="flex gap-3 border-b border-line py-5">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand" />
                <span className="text-sm leading-relaxed text-ink/75">{standard}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            index="04"
            label="Layout preview"
            title="How a published article will look."
            description="A clearly labelled template shows the structure, typography and metadata pattern. It contains no author, date or findings presented as real."
          />

          <div className="mt-10 border border-line bg-white lg:mt-14">
            <div className="flex items-center justify-between border-b border-line bg-smoke px-5 py-3">
              <span className="meta">Article layout</span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-brand">
                Template · not published
              </span>
            </div>
            <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="meta text-brand">Cybersecurity Awareness</p>
                <h3 className="display-3 mt-3 max-w-[20ch] text-ink">
                  Article title appears here
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  A short summary will explain the article’s purpose and the key takeaway for a
                  business audience.
                </p>
              </div>
              <div className="lg:col-span-3 lg:col-start-10">
                <div className="border-t border-line pt-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    Publication date
                  </p>
                  <p className="mt-1 text-sm text-muted">Not published</p>
                  <ArrowLink to="/insights/article-template" className="mt-4">
                    Open layout
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        index="05"
        eyebrow="Suggest a topic"
        title="Have a subject you would like covered?"
        description="Send a short note with the topic, the audience it is for and the decision it should support. We will consider it for the editorial programme."
        primaryLabel="Suggest a Topic"
        secondaryLabel="Explore Our Services"
      />
    </>
  )
}
