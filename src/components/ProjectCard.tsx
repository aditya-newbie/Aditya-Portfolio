import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { Badge } from './ui/Badge'
import { ArrowUpRightIcon, CloseIcon, GithubIcon } from './ui/Icons'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (lightboxOpen && !dialog.open) {
      dialog.showModal()
    } else if (!lightboxOpen && dialog.open) {
      dialog.close()
    }
  }, [lightboxOpen])

  const imageAlt =
    project.screenshotAlt ?? `${project.title} application preview`

  if (project.screenshot) {
    return (
      <>
        <article className="overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-border-hover">
          {/* Full-width showcase preserves wide collage clarity without cropping */}
          <div className="border-b border-border bg-canvas p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View full-size preview of ${project.title}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-surface text-left transition-colors duration-200 hover:border-accent-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <img
                src={project.screenshot}
                alt={imageAlt}
                className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-muted">
              <span className="font-mono text-[11px]">
                {project.title} interface previews
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
              >
                Click image to enlarge
              </button>
            </div>
          </div>

          {/* Structured project summary & metadata */}
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-7">
              <Badge variant="accent" className="mb-4">
                {project.category}
              </Badge>

              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                {project.title}
              </h3>

              {project.subtitle && (
                <p className="mt-1 font-mono text-xs text-accent">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="neutral">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              {project.meta.length > 0 && (
                <dl className="divide-y divide-border border-y border-border">
                  {project.meta.map((entry) => (
                    <div
                      key={entry.label}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="shrink-0 font-mono text-xs text-ink-muted">
                        {entry.label}
                      </dt>
                      <dd className="text-right text-ink-secondary">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-6">
                {hasLinks ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-accent-solid px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent-solid-hover"
                      >
                        <span>Live demo</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>Source code</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="font-mono text-xs text-ink-muted">
                    Live demo &amp; source links coming soon.
                  </p>
                )}
              </div>
            </div>

            {project.highlights.length > 0 && (
              <div className="border-t border-border pt-6 lg:col-span-12">
                <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Key implementation details
                </h4>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {project.highlights.map((note, idx) => {
                    const isOddLast =
                      project.highlights.length % 2 === 1 &&
                      idx === project.highlights.length - 1
                    return (
                      <li
                        key={note.title}
                        className={`rounded-lg border border-border bg-canvas p-4 ${
                          isOddLast ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <p className="flex items-center gap-2 text-sm font-medium text-ink">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{note.title}</span>
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {note.detail}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </article>

        <dialog
          ref={dialogRef}
          onClose={() => setLightboxOpen(false)}
          onClick={(event) => {
            if (event.target === dialogRef.current) {
              setLightboxOpen(false)
            }
          }}
          aria-label={`${project.title} full-size preview`}
          className="m-auto w-[min(94vw,76rem)] rounded-xl border border-border bg-surface p-0 text-ink backdrop:bg-black/80"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
            <span className="font-mono text-xs text-ink-secondary">
              {project.title} · Full preview
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-canvas text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="bg-canvas p-3 sm:p-4">
            <img
              src={project.screenshot}
              alt={imageAlt}
              className="mx-auto block max-h-[80svh] w-auto max-w-full rounded-lg border border-border object-contain"
            />
          </div>
        </dialog>
      </>
    )
  }

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-border-hover">
      <div className="grid lg:grid-cols-12">
        {/* Minimal placeholder preview when no screenshot is configured */}
        <div className="border-b border-border bg-canvas p-5 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div
            className="flex min-h-[14rem] flex-col justify-between rounded-lg border border-border bg-surface p-5 sm:aspect-[16/10] sm:p-6"
            aria-label={`${project.title} preview placeholder`}
          >
            <div className="flex items-center justify-between border-b border-border pb-3.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-ink-secondary">
                  {project.title.toLowerCase()}
                </span>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                {project.technologies.join(' · ')}
              </span>
            </div>

            <div
              className="my-auto grid grid-cols-1 gap-3 py-5 sm:grid-cols-3"
              aria-hidden="true"
            >
              <div className="flex flex-col gap-2.5 sm:col-span-2">
                <div className="h-2.5 w-24 rounded-sm bg-border-hover" />
                <div className="h-20 rounded-md border border-border bg-canvas p-3">
                  <div className="mb-2.5 h-2 w-1/3 rounded-sm bg-border" />
                  <div className="h-2 w-2/3 rounded-sm bg-border/70" />
                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-1.5 w-10 rounded-full bg-accent/60" />
                    <span className="h-1.5 w-6 rounded-full bg-accent-violet/45" />
                  </div>
                </div>
              </div>
              <div className="hidden flex-col gap-2.5 sm:flex">
                <div className="h-2.5 w-16 rounded-sm bg-border-hover" />
                <div className="flex h-20 flex-col justify-between rounded-md border border-border bg-canvas p-3">
                  <div className="h-2 w-full rounded-sm bg-border" />
                  <div className="h-2 w-4/5 rounded-sm bg-border/70" />
                  <div className="h-2 w-3/5 rounded-sm bg-accent/45" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
              <span className="text-lg font-semibold tracking-[-0.02em] text-ink">
                {project.title}
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                Screenshot slot · Preview pending
              </span>
            </div>
          </div>
        </div>

        {/* Project summary & metadata */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <Badge variant="accent" className="mb-4">
              {project.category}
            </Badge>

            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>

            {project.meta.length > 0 && (
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {project.meta.map((entry) => (
                  <div
                    key={entry.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt className="shrink-0 font-mono text-xs text-ink-muted">
                      {entry.label}
                    </dt>
                    <dd className="text-right text-ink-secondary">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {project.highlights.length > 0 && (
              <ul className="mt-5 space-y-2.5 text-sm text-ink-secondary">
                {project.highlights.map((note) => (
                  <li key={note.title} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink">
                        {note.title}:
                      </strong>{' '}
                      {note.detail}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-7 pt-1">
            {hasLinks ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent-solid px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent-solid-hover"
                  >
                    <span>Live demo</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>Source code</span>
                  </a>
                )}
              </div>
            ) : (
              <p className="font-mono text-xs text-ink-muted">
                Live demo &amp; source links coming soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
