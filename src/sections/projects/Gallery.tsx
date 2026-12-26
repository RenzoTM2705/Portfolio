import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery'
import { Exhibit } from './Exhibit'
import styles from './Gallery.module.css'

/** Pausa mínima antes de activar una pieza, para no reaccionar al ratón de paso. */
const HOVER_DELAY = 140
/** Margen alrededor de la pieza activa antes de soltarla. */
const RELEASE_MARGIN = 28

/**
 * Galería de proyectos.
 * - Sala: en pantallas amplias con ratón, el scroll avanza entre piezas que
 *   flotan inclinadas; al señalar o enfocar una, se pone en plano con su ficha.
 * - Recorrido: en táctil, pantallas pequeñas o con movimiento reducido, las
 *   piezas van en el flujo normal y se enderezan al llegar al centro.
 */
export function Gallery({ items }: { items: readonly Project[] }) {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()
  const roomy = useMediaQuery(
    '(min-width: 64rem) and (min-height: 36rem) and (hover: hover) and (pointer: fine)',
  )
  const room = roomy && !reducedMotion
  const rootRef = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLLIElement | null)[]>([])
  const [active, setActive] = useState<number | null>(null)
  const [current, setCurrent] = useState(0)
  const activeRef = useRef<number | null>(null)
  const hoverRef = useRef({ index: -1, timer: 0 })
  const positionRef = useRef({ now: 0, atActivation: 0, scrolledAt: 0 })

  const activate = useCallback((index: number | null) => {
    window.clearTimeout(hoverRef.current.timer)
    hoverRef.current = { index: -1, timer: 0 }
    activeRef.current = index
    positionRef.current.atActivation = positionRef.current.now
    setActive(index)
  }, [])

  useEffect(() => () => window.clearTimeout(hoverRef.current.timer), [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let frame = 0

    const update = () => {
      frame = 0
      const middle = window.innerHeight / 2

      if (room) {
        const box = root.getBoundingClientRect()
        const travel = box.height - window.innerHeight
        const progress = Math.min(1, Math.max(0, -box.top / travel))
        const position = progress * (items.length - 1)
        const travelled = positionRef.current
        if (position !== travelled.now) travelled.scrolledAt = performance.now()
        travelled.now = position
        // Seguir avanzando por la sala suelta la pieza.
        if (activeRef.current !== null && Math.abs(position - travelled.atActivation) > 0.12) {
          const held = nodes.current[activeRef.current]
          if (held?.contains(document.activeElement)) travelled.atActivation = position
          else activate(null)
        }
        root.style.setProperty('--position', position.toFixed(4))
        nodes.current.forEach((node, index) => {
          if (!node) return
          const distance = index - position
          // Lo que queda detrás de la cámara o muy al fondo no se ve ni se puede enfocar por error.
          const opacity =
            distance < 0 ? Math.max(0, 1 + distance * 2.2) : Math.max(0, 1 - Math.max(0, distance - 0.4) * 0.62)
          node.style.setProperty('--presence', opacity.toFixed(3))
          node.style.setProperty('--caption', Math.max(0, 1 - Math.abs(distance) * 2).toFixed(3))
          // Solo responde lo que se ve: una pieza ya rebasada no debe tapar a la siguiente.
          node.style.pointerEvents = opacity > 0.35 && distance < 1.3 ? 'auto' : 'none'
        })
        setCurrent(Math.round(position))
        return
      }

      let closest = -1
      let best = window.innerHeight * 0.36
      nodes.current.forEach((node, index) => {
        if (!node) return
        const box = node.getBoundingClientRect()
        const distance = Math.abs(box.top + box.height / 2 - middle)
        if (distance < best) {
          best = distance
          closest = index
        }
      })
      setActive(closest < 0 ? null : closest)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [room, items.length, activate])

  const goTo = useCallback(
    (index: number) => {
      const root = rootRef.current
      if (!root) return
      const top = root.getBoundingClientRect().top + window.scrollY
      const travel = root.offsetHeight - window.innerHeight
      window.scrollTo({ top: top + (travel * index) / Math.max(1, items.length - 1), behavior: 'smooth' })
    },
    [items.length],
  )

  // La pieza activa se mueve al centro y puede salir de debajo del cursor. Por
  // eso no se suelta con `pointerleave`: se comprueba si el ratón se aleja tanto
  // de donde estaba como de donde está ahora.
  useEffect(() => {
    if (!room || active === null) return
    const node = nodes.current[active]
    if (!node) return
    const origin = node.getBoundingClientRect()

    const inside = (box: DOMRect, x: number, y: number) =>
      x > box.left - RELEASE_MARGIN &&
      x < box.right + RELEASE_MARGIN &&
      y > box.top - RELEASE_MARGIN &&
      y < box.bottom + RELEASE_MARGIN

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || inside(origin, event.clientX, event.clientY)) return
      const parts = [node, ...node.querySelectorAll('article')]
      if (parts.some((part) => inside(part.getBoundingClientRect(), event.clientX, event.clientY))) return
      activate(null)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [room, active, activate])

  const handleHover = useCallback(
    (index: number) => {
      const hover = hoverRef.current
      if (!room || activeRef.current !== null || hover.index === index) return
      if (performance.now() - positionRef.current.scrolledAt < HOVER_DELAY) return
      window.clearTimeout(hover.timer)
      hoverRef.current = { index, timer: window.setTimeout(() => activate(index), HOVER_DELAY) }
    },
    [room, activate],
  )
  const handleActivate = useCallback(
    (index: number) => {
      if (room) activate(index)
    },
    [room, activate],
  )
  const handleDeactivate = useCallback(() => {
    if (room) activate(null)
  }, [room, activate])

  return (
    <div
      ref={rootRef}
      className={cx(room ? styles.room : styles.path, reducedMotion && styles.still)}
      style={{ '--count': items.length } as CSSProperties}
    >
      <div
        className={styles.stage}
        // Salir de una pieza antes de tiempo cancela su activación.
        onPointerOver={(event) => {
          const { index, timer } = hoverRef.current
          if (index < 0 || nodes.current[index]?.contains(event.target as Node)) return
          window.clearTimeout(timer)
          hoverRef.current = { index: -1, timer: 0 }
        }}
        // El navegador desplaza la escena para mostrar un enlace enfocado: se
        // anula y es el scroll de la página el que lleva hasta la pieza.
        onScroll={(event) => {
          if (room) event.currentTarget.scrollTo(0, 0)
        }}
      >
        {room ? <div className={styles.floor} aria-hidden="true" /> : null}

        <ol className={cx(styles.track, active !== null && styles.hasActive)}>
          {items.map((project, index) => (
            <Exhibit
              key={project.slug}
              project={project}
              index={index}
              active={active === index || reducedMotion}
              onHover={handleHover}
              onActivate={handleActivate}
              onReach={(at) => {
                if (room) goTo(at)
              }}
              onDeactivate={handleDeactivate}
              itemRef={(node) => {
                nodes.current[index] = node
              }}
            />
          ))}
        </ol>

        {room ? (
          <nav className={styles.index} aria-label={t.projects.index}>
            {items.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                className={styles.indexButton}
                aria-current={current === index ? 'true' : undefined}
                onClick={() => goTo(index)}
              >
                {project.name}
              </button>
            ))}
          </nav>
        ) : null}
      </div>
    </div>
  )
}
