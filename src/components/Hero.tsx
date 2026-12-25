import { PROFILE, PROFILE_SNAPSHOT } from '../data/portfolio'
import { ArrowRightIcon } from './ui/Icons'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="hero-enter mb-6 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{PROFILE.status}</span>
            </div>

            {PROFILE.name && (
              <p className="hero-enter hero-enter-delay-1 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-secondary sm:text-sm">
                <span className="font-medium text-ink">{PROFILE.name}</span>
                {PROFILE.location && (
                  <>
                    <span className="text-border-strong" aria-hidden="true">
                      /
                    </span>
                    <span className="text-ink-muted">{PROFILE.location}</span>
                  </>
                )}
              </p>
            )}

            <h1
              id="hero-heading"
              className="hero-enter hero-enter-delay-1 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              {PROFILE.headline}
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-accent-solid px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-accent-solid-hover"
              >
                <span>View Cryptora</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:border-border-hover hover:bg-surface-elevated hover:text-ink"
              >
                Get in touch
              </a>
            </div>
          </div>

          <aside
            aria-label="Developer overview"
            className="hero-enter hero-enter-delay-2 lg:col-span-5"
          >
            <div className="rounded-xl border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-mono text-xs text-ink-muted">profile.summary</span>
                <span className="font-mono text-[11px] text-accent-violet">
                  {PROFILE.background.toLowerCase()}
                </span>
              </div>

              <dl className="divide-y divide-border px-5">
                {PROFILE_SNAPSHOT.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="shrink-0 font-mono text-xs text-ink-muted">
                      {item.label}
                    </dt>
                    <dd className="text-right text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
