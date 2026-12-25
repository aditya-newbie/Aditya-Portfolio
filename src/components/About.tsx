import { PRINCIPLES } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { SectionHeader } from './ui/SectionHeader'

export function About() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          index="04 / About"
          id="about-heading"
          title="Background & Approach"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-prose space-y-5 text-[15px] leading-[1.75] text-ink-secondary sm:text-base lg:col-span-6">
            <p>
              I&apos;m Aditya Gupta, a self-taught frontend developer based in
              Bihar, India, focused on building clean, maintainable web
              applications with JavaScript, TypeScript, React, and Tailwind CSS.
              Along the way I&apos;ve also worked with Zustand, TanStack Query,
              IndexedDB, REST APIs, and interactive financial charting.
            </p>
            <p>
              My main project is Cryptora, a client-side cryptocurrency market
              intelligence and paper trading app built with React and
              TypeScript. Right now I&apos;m deepening my understanding of React
              internals, rendering behavior, and optimization while starting to
              explore backend development.
            </p>
            <p>
              I&apos;m looking for a frontend developer internship or junior role
              where I can contribute to real products, learn from experienced
              engineers, and continue growing through thoughtful code review.
            </p>
          </div>

          <div className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Working principles
            </h3>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface px-5 sm:px-6">
              {PRINCIPLES.map((principle) => (
                <div key={principle.id} className="py-4">
                  <dt className="text-sm font-medium text-ink">
                    {principle.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {principle.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
