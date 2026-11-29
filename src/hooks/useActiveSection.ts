import { useEffect, useState } from 'react'

/** Fraction of the viewport at which a section becomes the active one. */
const ACTIVATION_LINE = 0.4

export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (elements.length === 0) return

    let frame = 0

    const update = () => {
      frame = 0

      const line = window.innerHeight * ACTIVATION_LINE
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

      let next = elements[0].id

      if (atBottom) {
        next = elements[elements.length - 1].id
      } else {
        for (const element of elements) {
          if (element.getBoundingClientRect().top <= line) {
            next = element.id
          }
        }
      }

      setActive(next)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}
