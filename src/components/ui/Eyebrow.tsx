import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type EyebrowProps = {
  children: ReactNode
  index?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function Eyebrow({ children, index, tone = 'light', className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'eyebrow inline-flex items-center gap-2.5',
        tone === 'dark' ? 'text-white/55' : 'text-muted',
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-brand" />
      {index ? (
        <>
          <span className={tone === 'dark' ? 'text-white/40' : 'text-ink/45'}>{index}</span>
          <span aria-hidden="true" className={tone === 'dark' ? 'text-white/25' : 'text-ink/25'}>
            /
          </span>
        </>
      ) : null}
      <span>{children}</span>
    </span>
  )
}
