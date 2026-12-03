import { ArrowLeft, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Notice } from '../components/ui/Notice'
import seoData from '../data/seo.json'

const seo = seoData.articleTemplate

const sections = [
  { id: 'summary', label: 'Summary' },
  { id: 'why-it-matters', label: 'Why this matters' },
  { id: 'guidance', label: 'What the guidance covers' },
  { id: 'practical-steps', label: 'Practical steps' },
  { id: 'limits', label: 'Limits and context' },
  { id: 'references', label: 'References' },
]

export function ArticleTemplatePage() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.ogType as 'article'}
        noindex
      />

      <article>
        <header className="border-b border-line bg-paper">
          <div className="container-page">
            <div className="flex items-center justify-between border-b border-line py-4">
              <Breadcrumbs current="Article template" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-brand">
                Template preview
              </span>
            </div>

            <div className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
              <div className="lg:col-span-8">
                <Eyebrow>Cybersecurity Awareness</Eyebrow>
                <h1 className="display-1 mt-5 max-w-[16ch] text-ink">Article title appears here</h1>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.7] text-muted">
                  A short standfirst will introduce the article, state who it is for and explain
                  the decision it is intended to support.
                </p>
                <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-4">
                  <div>
                    <dt className="meta">Status</dt>
                    <dd className="mt-1 text-xs font-medium text-ink">Layout template</dd>
                  </div>
                  <div>
                    <dt className="meta">Publication date</dt>
                    <dd className="mt-1 text-xs text-muted">Not published</dd>
                  </div>
                  <div>
                    <dt className="meta">Author</dt>
                    <dd className="mt-1 text-xs text-muted">Not assigned</dd>
                  </div>
                </dl>
              </div>

              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="border border-line bg-smoke p-5">
                  <p className="meta">On this page</p>
                  <ul className="mt-3 space-y-2">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-[13px] leading-snug text-muted transition-colors hover:text-ink"
                        >
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </header>

        <div className="container-page py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Notice
                tone="warning"
                icon={<FileText className="h-5 w-5" />}
                title="Template preview — not published content"
              >
                This page demonstrates the article layout. The text below is placeholder guidance
                for the editorial team and must be replaced with reviewed, referenced content
                before publication. The page is excluded from search engines.
              </Notice>

              <div className="prose-legal mt-10 max-w-none [&>h2:first-of-type]:mt-0">
                <h2 id="summary" className="scroll-mt-28">
                  Summary
                </h2>
                <p>
                  [A concise summary of the article’s purpose and key takeaway will appear here.
                  It should be understandable without specialist knowledge.]
                </p>

                <div className="my-8 border border-line bg-smoke p-5">
                  <p className="meta text-ink">Key points</p>
                  <ul className="mt-3">
                    <li>[First key point, written as a complete statement.]</li>
                    <li>[Second key point, linked to the evidence in the article.]</li>
                    <li>[Third key point, with any relevant limitation.]</li>
                  </ul>
                </div>

                <h2 id="why-it-matters" className="scroll-mt-28">
                  Why this matters
                </h2>
                <p>
                  This paragraph will explain the business or operational relevance of the topic.
                  Claims should be supported by a reference or clearly framed as general guidance.
                  Where the evidence is incomplete, the article should say so.
                </p>

                <h2 id="guidance" className="scroll-mt-28">
                  What the guidance covers
                </h2>
                <p>
                  [This section will define the scope of the guidance, the audience it applies to
                  and any assumptions that affect the recommendations.]
                </p>
                <h3>Context and definitions</h3>
                <p>
                  [Short definitions or context will appear here so that readers can apply the
                  guidance without needing to consult a separate glossary.]
                </p>

                <blockquote className="my-8 border-l-2 border-brand pl-5 font-serif text-xl italic leading-snug text-ink/70">
                  A short, attributable quotation or key statement may appear here.
                </blockquote>

                <h2 id="practical-steps" className="scroll-mt-28">
                  Practical steps
                </h2>
                <p>
                  [The article will set out a small number of actions that a reader can take
                  without specialised tools. Each step should state what it achieves and any
                  dependency.]
                </p>
                <ul>
                  <li>[Step one: what to do, who owns it and what good looks like.]</li>
                  <li>[Step two: how to verify that the action has been completed.]</li>
                  <li>[Step three: when to escalate or seek specialist support.]</li>
                </ul>

                <h2 id="limits" className="scroll-mt-28">
                  Limits and context
                </h2>
                <p>
                  [This section will state what the guidance does not cover, which frameworks or
                  legal requirements may change the answer, and where the reader should seek
                  further advice.]
                </p>

                <h2 id="references" className="scroll-mt-28">
                  References
                </h2>
                <ol className="mb-5 list-decimal space-y-2 pl-5">
                  <li>[Source title, publisher, publication date, link.]</li>
                  <li>[Source title, publisher, publication date, link.]</li>
                </ol>
              </div>

              <div className="mt-12 border-t border-line pt-6">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Back to Insights
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-3 lg:col-start-10">
              <div className="lg:sticky lg:top-28">
                <div className="border-t border-line pt-5">
                  <p className="meta">Editorial checklist</p>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted">
                    <li>Category assigned</li>
                    <li>Claims referenced</li>
                    <li>Publication date added on release</li>
                    <li>Metadata reviewed</li>
                    <li>Layout checked on mobile</li>
                  </ul>
                </div>
                <p className="mt-6 text-xs leading-relaxed text-muted/70">
                  This template is excluded from search engines and is not presented as published
                  guidance.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  )
}
