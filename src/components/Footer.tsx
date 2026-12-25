import { PROFILE } from '../data/portfolio'
import { ArrowUpIcon } from './ui/Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          {PROFILE.name ? `© ${year} ${PROFILE.name} · ` : `© ${year} · `}
          Built with React, TypeScript &amp; Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
