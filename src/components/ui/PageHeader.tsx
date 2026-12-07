import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { siteConfig } from '../../data/site'
import { Breadcrumbs } from './Breadcrumbs'
import { Eyebrow } from './Eyebrow'

type PageHeaderProps = {
  index: string
  label: string
  title: ReactNode
  titleClassName?: string
  intro: ReactNode
  tone?: 'light' | 'dark'
  aside?: ReactNode
  children?: ReactNode
}

export function PageHeader({
  index,
  label,
  title,
  titleClassName,
  intro,
  tone = 'light',
  aside,
  children,
}: PageHeaderProps) {
  const isDark = tone === 'dark'

  return (
    <section
      className={cn(
        'border-b',
        isDark ? 'border-white/10 bg-charcoal text-white' : 'border-line bg-paper text-ink',
      )}
    >
      <div className="container-page">
        <div
          className={cn(
            'flex items-center justify-between border-b py-4',
            isDark ? 'border-white/10' : 'border-line',
          )}
        >
          <Breadcrumbs current={label} tone={tone} />
          <span
            className={cn(
              'meta hidden sm:block',
              isDark ? 'text-white/30' : 'text-muted/70',
            )}
          >
            {siteConfig.supportingPhrase}
          </span>
        </div>

        <div className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-7">
            <Eyebrow index={index} tone={tone}>
              {label}
            </Eyebrow>
            <h1
              className={cn(
                'display-1 mt-6 max-w-[16ch]',
                isDark ? 'text-white' : 'text-ink',
                titleClassName,
              )}
            >
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <div
              className={cn(
                'text-[1.0625rem] leading-[1.7]',
                isDark ? 'text-white/65' : 'text-muted',
              )}
            >
              {intro}
            </div>
            {aside ? <div className="mt-6">{aside}</div> : null}
          </div>
        </div>

        {children ? <div className="pb-8 lg:pb-10">{children}</div> : null}
      </div>
    </section>
  )
}
