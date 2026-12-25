import type { ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'accent' | 'violet'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'border-border bg-surface-elevated text-ink-secondary',
  accent:
    'border-accent-border bg-accent-soft text-accent',
  violet:
    'border-border-hover bg-surface-elevated text-accent-violet',
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium tracking-tight ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
