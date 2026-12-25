import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { CloseIcon, CodeMarkIcon, MenuIcon } from './ui/Icons'

const sectionIds = NAV_ITEMS.map((item) => item.id)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const brandLabel = PROFILE.name ?? 'Portfolio'

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-canvas transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-b border-border' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-ink transition-colors hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-accent">
            <CodeMarkIcon className="h-4 w-4" />
          </span>
          <span>{brandLabel}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'bg-surface-elevated font-medium text-ink'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:border-border-hover hover:text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-canvas px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-md px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-surface-elevated font-medium text-accent'
                        : 'text-ink-secondary hover:bg-surface hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
