import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type ArrowLinkProps = {
  to: string
  children: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

export function ArrowLink({ to, children, tone = 'light', className }: ArrowLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold transition-colors',
        tone === 'dark'
          ? 'border-white/20 text-white hover:border-brand hover:text-brand'
          : 'border-ink/20 text-ink hover:border-brand hover:text-brand',
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  )
}
