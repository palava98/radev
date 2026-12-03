import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { mainNavigation, legalNavigation } from '../../data/navigation'
import { siteConfig } from '../../data/site'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => setIsOpen(false), [])

  return (
    <>
      <div className="bg-ink text-white">
        <div className="container-page flex h-9 items-center justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
            Cybersecurity advisory · Cameroon · International
          </p>
          <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40 sm:block">
            {siteConfig.supportingPhrase}
          </p>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 border-b border-line bg-paper transition-shadow duration-200',
          isScrolled && 'shadow-[0_2px_12px_rgba(11,11,12,0.06)]',
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-6 lg:h-[88px]">
          <Logo />

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[13px] font-medium text-ink/70 transition-colors hover:text-ink',
                    'after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-200',
                    isActive && 'text-ink after:scale-x-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <span aria-hidden="true" className="h-6 w-px bg-line" />
            <ButtonLink to="/contact" size="sm">
              Request a consultation
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-ink lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </header>

      {isOpen ? <MobileNavigation onClose={closeMenu} /> : null}
    </>
  )
}

function MobileNavigation({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('aria-hidden'))

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 bg-paper lg:hidden"
    >
      <div ref={panelRef} className="flex h-full flex-col">
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
          <Logo imageClassName="h-11" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-ink"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-10 pt-6">
          <nav aria-label="Mobile primary navigation">
            <ul>
              {mainNavigation.map((item, index) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-baseline justify-between border-b border-line py-5 transition-colors',
                        isActive ? 'text-brand' : 'text-ink hover:text-brand',
                      )
                    }
                  >
                    <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-7">
            <ButtonLink to="/contact" className="w-full" showArrow onClick={onClose}>
              Request a consultation
            </ButtonLink>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-serif text-lg italic text-ink/70">{siteConfig.tagline}</p>
            <a
              href={siteConfig.url}
              className="mt-3 inline-block text-sm font-medium text-ink hover:text-brand"
              rel="noreferrer noopener"
            >
              {siteConfig.domain}
            </a>
            <p className="mt-1 text-sm text-muted">{siteConfig.contact.location}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {legalNavigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="text-xs text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
