interface SectionHeaderProps {
  index: string
  id: string
  title: string
  description?: string
}

export function SectionHeader({ index, id, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl md:mb-12">
      <p className="mb-3 font-mono text-xs tracking-wide text-accent">
        {index}
      </p>
      <h2
        id={id}
        className="text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </div>
  )
}
