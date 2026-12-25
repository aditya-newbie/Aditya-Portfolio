import { PROFILE, PROJECTS } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import { ProjectCard } from './ProjectCard'
import { ArrowUpRightIcon } from './ui/Icons'
import { SectionHeader } from './ui/SectionHeader'

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          index="01 / Projects"
          id="projects-heading"
          title="Featured Work"
          description="Highlighting my main project built with React and TypeScript."
        />

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 rounded-lg border border-border bg-surface/60 px-5 py-4 text-sm text-ink-muted sm:flex-row sm:items-center">
          <p>More projects will be added here as they are built and documented.</p>
          {PROFILE.githubUrl && (
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-accent transition-colors hover:text-accent-violet"
            >
              <span>View GitHub</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
