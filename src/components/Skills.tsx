import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { SectionHeader } from './ui/SectionHeader'

const toneStyles: Record<
  SkillGroup['tone'],
  { dot: string; label: string }
> = {
  primary: {
    dot: 'bg-accent',
    label: 'text-accent',
  },
  familiar: {
    dot: 'bg-accent-violet',
    label: 'text-accent-violet',
  },
  exploring: {
    dot: 'border border-ink-muted bg-transparent',
    label: 'text-ink-muted',
  },
}

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          index="02 / Skills"
          id="skills-heading"
          title="Technical Stack"
          description="Grouped by core focus, ecosystem tools used in projects, and topics I am currently studying."
        />

        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Primary focus</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-violet" aria-hidden="true" />
            <span>Familiar &amp; project tooling</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full border border-ink-muted bg-transparent" aria-hidden="true" />
            <span>Currently exploring</span>
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {SKILL_GROUPS.map((group) => {
            const style = toneStyles[group.tone]
            return (
              <article
                key={group.id}
                className="flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${style.dot}`}
                    aria-hidden="true"
                  />
                  <h3 className={`font-mono text-xs font-medium uppercase tracking-wider ${style.label}`}>
                    {group.title}
                  </h3>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-ink-secondary">
                  {group.subtitle}
                </p>

                <ul className="mt-auto space-y-2 border-t border-border pt-4">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between rounded-md border border-border bg-canvas px-3 py-2 text-sm text-ink transition-colors duration-150 hover:border-border-hover"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
