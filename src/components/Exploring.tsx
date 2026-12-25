import { LEARNING_INTERESTS, type InterestIconKey } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { ActivityIcon, GaugeIcon, LayersIcon, ServerIcon } from './ui/Icons'
import { SectionHeader } from './ui/SectionHeader'

function InterestIcon({ icon }: { icon: InterestIconKey }) {
  const iconClass = 'h-4 w-4 text-accent'
  switch (icon) {
    case 'layers':
      return <LayersIcon className={iconClass} />
    case 'activity':
      return <ActivityIcon className={iconClass} />
    case 'gauge':
      return <GaugeIcon className={iconClass} />
    case 'server':
      return <ServerIcon className={iconClass} />
  }
}

export function Exploring() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          index="03 / Exploring"
          id="exploring-heading"
          title="Engineering Interests & Direction"
          description="Topics I am actively reading about and practicing as I build stronger frontend fundamentals."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {LEARNING_INTERESTS.map((item) => (
            <article
              key={item.id}
              className="group rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-canvas transition-colors group-hover:border-accent-border">
                  <InterestIcon icon={item.icon} />
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-base font-semibold tracking-[-0.015em] text-ink">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
