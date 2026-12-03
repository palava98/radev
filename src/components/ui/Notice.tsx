import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type NoticeProps = {
  children: ReactNode
  title?: string
  tone?: 'neutral' | 'warning' | 'dark'
  icon?: ReactNode
  className?: string
  role?: 'note' | 'status' | 'alert'
}

export function Notice({
  children,
  title,
  tone = 'neutral',
  icon,
  className,
  role = 'note',
}: NoticeProps) {
  return (
    <div
      role={role}
      className={cn(
        'border p-5',
        tone === 'neutral' && 'border-line bg-smoke text-muted',
        tone === 'warning' && 'border-brand/25 bg-brand-soft text-ink',
        tone === 'dark' && 'border-white/15 bg-white/[0.04] text-white/65',
        className,
      )}
    >
      <div className="flex gap-3">
        {icon ? <div className="mt-0.5 shrink-0 text-brand">{icon}</div> : null}
        <div className="min-w-0">
          {title ? (
            <p className={cn('text-sm font-semibold', tone === 'dark' ? 'text-white' : 'text-ink')}>
              {title}
            </p>
          ) : null}
          <div className={cn('text-sm leading-relaxed', title && 'mt-1.5')}>{children}</div>
        </div>
      </div>
    </div>
  )
}
