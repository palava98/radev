import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type LogoProps = {
  className?: string
  imageClassName?: string
}

/**
 * The official RADEVSEC artwork. The source file has a grey background, so it is
 * presented as an intact logo plate rather than being recoloured or redrawn.
 * The image is cropped only to remove the empty margin around the supplied lockup.
 */
export function Logo({ className, imageClassName }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="RADEVSEC — home"
      className={cn('inline-flex shrink-0 items-center', className)}
    >
      <img
        src="/brand/radevsec-logo.png"
        alt="RADEVSEC — Protect What Matters"
        width={502}
        height={232}
        draggable={false}
        className={cn('block h-11 w-auto lg:h-14', imageClassName)}
      />
    </Link>
  )
}
