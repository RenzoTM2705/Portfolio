import { useEffect, useState, type RefObject } from 'react'

/**
 * `near`: ya estuvo cerca de la pantalla (sirve para montar la escena una vez).
 * `visible`: se ve ahora mismo (sirve para pausar el render fuera de pantalla).
 */
export function useOnScreen(ref: RefObject<HTMLElement | null>, margin = '400px') {
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setNear(true)
        nearObserver.disconnect()
      },
      { rootMargin: margin },
    )
    const visibleObserver = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    )

    nearObserver.observe(element)
    visibleObserver.observe(element)
    return () => {
      nearObserver.disconnect()
      visibleObserver.disconnect()
    }
  }, [ref, margin])

  return { near, visible }
}
