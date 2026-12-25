import { useEffect, useState } from 'react'

/**
 * Tracks which section ID is currently most visible in the viewport
 * so navigation links can reflect the reader's position.
 */
export function useActiveSection(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)
  const key = sectionIds.join(',')

  useEffect(() => {
    const ids = key ? key.split(',') : []
    if (ids.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const ratios = new Map<string, number>()

    const isNearBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 40

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        if (window.scrollY < 160) {
          setActiveId(null)
          return
        }

        if (isNearBottom()) {
          setActiveId(ids[ids.length - 1])
          return
        }

        let bestId: string | null = null
        let bestRatio = 0

        for (const id of ids) {
          const ratio = ratios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId !== null) {
          setActiveId(bestId)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveId(null)
        return
      }

      if (isNearBottom()) {
        setActiveId(ids[ids.length - 1])
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [key])

  return activeId
}
