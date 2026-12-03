import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseStyles =
  'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] text-[13px] font-semibold leading-none tracking-[0.005em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white',
  inverse: 'border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink',
  light: 'bg-white text-ink hover:bg-smoke',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-[12px]',
  md: 'h-12 px-6',
  lg: 'h-14 px-7 text-sm',
}

type StyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: StyleProps = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className)
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  StyleProps & {
    showArrow?: boolean
    children: ReactNode
  }

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  showArrow = false,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </button>
  )
}

type ButtonLinkProps = StyleProps & {
  to?: string
  href?: string
  showArrow?: boolean
  children: ReactNode
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'>

export function ButtonLink({
  to,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={buttonStyles({ variant, size, className })} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={buttonStyles({ variant, size, className })}
      {...props}
      {...(href?.startsWith('http') ? { rel: 'noreferrer noopener' } : {})}
    >
      {content}
    </a>
  )
}
