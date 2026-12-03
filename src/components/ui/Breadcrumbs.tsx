import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type BreadcrumbsProps = {
  current: string
  tone?: 'light' | 'dark'
}

export function Breadcrumbs({ current, tone = 'light' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]',
          tone === 'dark' ? 'text-white/40' : 'text-muted',
        )}
      >
        <li>
          <Link
            to="/"
            className={cn(
              'transition-colors',
              tone === 'dark' ? 'hover:text-white' : 'hover:text-ink',
            )}
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true" className={tone === 'dark' ? 'text-white/20' : 'text-ink/20'}>
          /
        </li>
        <li aria-current="page" className={tone === 'dark' ? 'text-white/70' : 'text-ink/70'}>
          {current}
        </li>
      </ol>
    </nav>
  )
}
