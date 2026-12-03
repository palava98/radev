import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Eyebrow } from './Eyebrow'

type SectionHeadingProps = {
  index?: string
  label: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'border-t pt-6',
        tone === 'dark' ? 'border-white/15' : 'border-line',
        className,
      )}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow index={index} tone={tone}>
            {label}
          </Eyebrow>
          <h2
            className={cn(
              'display-2 mt-5 max-w-[18ch]',
              tone === 'dark' ? 'text-white' : 'text-ink',
            )}
          >
            {title}
          </h2>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:pt-1">
          {description ? (
            <div
              className={cn(
                'text-[0.9375rem] leading-[1.75] sm:text-base',
                tone === 'dark' ? 'text-white/60' : 'text-muted',
              )}
            >
              {description}
            </div>
          ) : null}
          {action}
        </div>
      </div>
    </div>
  )
}
