import { useState, type ReactNode } from 'react'
import { PROFILE } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './ui/Icons'
import { SectionHeader } from './ui/SectionHeader'

interface ContactSlot {
  id: string
  label: string
  href: string | null
  value: string | null
  external?: boolean
  icon: ReactNode
}

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()
  const [copied, setCopied] = useState(false)

  const slots: ContactSlot[] = [
    {
      id: 'email',
      label: 'Email',
      href: PROFILE.email ? `mailto:${PROFILE.email}` : null,
      value: PROFILE.email,
      icon: <MailIcon className="h-4 w-4" />,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.githubUrl,
      value: PROFILE.githubUrl ? 'View profile' : null,
      external: true,
      icon: <GithubIcon className="h-4 w-4" />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE.linkedinUrl,
      value: PROFILE.linkedinUrl ? 'Connect' : null,
      external: true,
      icon: <LinkedinIcon className="h-4 w-4" />,
    },
  ]

  if (PROFILE.resumeUrl) {
    slots.push({
      id: 'resume',
      label: 'Resume',
      href: PROFILE.resumeUrl,
      value: 'View document',
      external: true,
      icon: <FileTextIcon className="h-4 w-4" />,
    })
  }

  const handleCopyEmail = async () => {
    if (!PROFILE.email || typeof navigator === 'undefined' || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          index="05 / Contact"
          id="contact-heading"
          title="Get in touch"
        />

        <div className="rounded-xl border border-border border-t-accent-solid/80 bg-surface p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                Open to frontend internships &amp; junior developer roles.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {PROFILE.location ? `Based in ${PROFILE.location}. ` : ''}
                If you&apos;re hiring for a frontend role or want to discuss a
                project, I&apos;d be glad to connect.
              </p>

              {PROFILE.email && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-md bg-accent-solid px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent-solid-hover"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Send an email</span>
                  </a>

                  <a
                    href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(PROFILE.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-canvas px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-canvas px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-4 w-4 text-accent" />
                        <span className="text-ink">Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  <span className="sr-only" aria-live="polite">
                    {copied ? 'Email address copied to clipboard.' : ''}
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <ul className="divide-y divide-border rounded-lg border border-border bg-canvas">
                {slots.map((slot) => (
                  <li key={slot.id}>
                    {slot.href ? (
                      <a
                        href={slot.href}
                        target={slot.external ? '_blank' : undefined}
                        rel={slot.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between gap-4 px-4 py-3.5 text-sm transition-colors hover:bg-surface-elevated"
                      >
                        <span className="flex items-center gap-3 text-ink">
                          <span className="text-ink-muted transition-colors group-hover:text-accent">
                            {slot.icon}
                          </span>
                          <span className="font-medium">{slot.label}</span>
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary group-hover:text-ink">
                          <span>{slot.value}</span>
                          {slot.external && (
                            <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                          )}
                        </span>
                      </a>
                    ) : (
                      <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
                        <span className="flex items-center gap-3 text-ink-secondary">
                          <span className="text-ink-muted">{slot.icon}</span>
                          <span>{slot.label}</span>
                        </span>
                        <span className="font-mono text-xs text-ink-muted">
                          Link pending
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
