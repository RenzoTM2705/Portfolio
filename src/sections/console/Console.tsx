import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import portrait from '../../assets/retrato-consola.png'
import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { Cartridge } from './Cartridge'
import { ProjectSheet } from './ProjectSheet'
import styles from './Console.module.css'

/** Tiempo que se ve la pantalla de inicio antes de que entre sola la primera pieza. */
const DEMO_DELAY = 1500
const FLIGHT = { duration: 480, easing: 'cubic-bezier(0.3, 0.9, 0.35, 1)' }
/** Capas apiladas que dan grosor a la carcasa. */
const LAYERS = [1, 2, 3, 4, 5, 6, 7, 8]

/** Lleva una pieza desde donde estaba hasta su sitio actual. */
function fly(node: HTMLElement | null, from: DOMRect | undefined, lift: number) {
  if (!node || !from) return
  const to = node.getBoundingClientRect()
  const x = from.left - to.left
  const y = from.top - to.top
  node.animate(
    [
      { transform: `translate(${x}px, ${y}px)` },
      { transform: `translate(0, ${-lift}px)`, offset: 0.72 },
      { transform: 'none' },
    ],
    FLIGHT,
  )
}

/**
 * Consola de proyectos: cada cartucho carga su proyecto en la pantalla.
 * La cruceta y las flechas cambian de cartucho; A abre la demo y B el código.
 */
export function Console({ items }: { items: readonly Project[] }) {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()
  const [selected, setSelected] = useState<number | null>(null)
  const touched = useRef(false)
  const demoAt = useRef(-Infinity)
  const roomRef = useRef<HTMLDivElement>(null)
  const deviceRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)
  const shelfRef = useRef<HTMLUListElement>(null)
  const cartridges = useRef<(HTMLButtonElement | null)[]>([])
  const flight = useRef<{ out: number | null; slot?: DOMRect; shelf?: DOMRect } | null>(null)

  const project = selected === null ? null : items[selected]

  const load = useCallback(
    (index: number | null) => {
      touched.current = true
      setSelected((previous) => {
        if (previous === index) return previous
        flight.current = {
          out: previous,
          slot: slotRef.current?.getBoundingClientRect(),
          shelf: index === null ? undefined : cartridges.current[index]?.getBoundingClientRect(),
        }
        return index
      })
    },
    [],
  )

  const step = (delta: number) => {
    const next = selected === null ? 0 : (selected + delta + items.length) % items.length
    load(next)
    return next
  }

  // El cartucho nuevo vuela a la ranura y el anterior vuelve a su hueco.
  useLayoutEffect(() => {
    const now = flight.current
    flight.current = null
    if (!now) return
    const shelf = shelfRef.current
    const button = selected === null ? null : cartridges.current[selected]
    if (shelf && button && shelf.scrollWidth > shelf.clientWidth) {
      shelf.scrollTo({
        left: button.offsetLeft - (shelf.clientWidth - button.offsetWidth) / 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    }
    if (reducedMotion) return
    if (selected !== null) fly(slotRef.current, now.shelf, 44)
    if (now.out !== null) {
      fly(cartridges.current[now.out]?.firstElementChild as HTMLElement | null, now.slot, 12)
    }
  }, [selected, reducedMotion])

  // Al llegar a la consola se ve el inicio y, si nadie toca nada, entra el primer cartucho.
  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return
    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer)
        if (!entry.isIntersecting || touched.current) return
        timer = window.setTimeout(() => {
          if (touched.current) return
          demoAt.current = performance.now()
          load(0)
        }, reducedMotion ? 0 : DEMO_DELAY)
      },
      { threshold: 0.7 },
    )
    observer.observe(screen)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [load, reducedMotion])

  // Llega tumbada desde el fondo de la sala y se endereza con el scroll.
  useEffect(() => {
    const room = roomRef.current
    const device = deviceRef.current
    if (!room || !device) return
    if (reducedMotion) {
      room.style.setProperty('--arrive', '1')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const { top } = device.getBoundingClientRect()
      const height = window.innerHeight
      const arrive = Math.min(1, Math.max(0, (height - top) / (height * 0.62)))
      room.style.setProperty('--arrive', arrive.toFixed(3))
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
  }, [reducedMotion])

  // La consola se vuelve un poco hacia el ratón.
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || reducedMotion) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const { style } = event.currentTarget
    style.setProperty('--turn-y', ((event.clientX - left) / width - 0.5).toFixed(3))
    style.setProperty('--turn-x', ((event.clientY - top) / height - 0.5).toFixed(3))
  }

  const handleKeys = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!delta) return
    event.preventDefault()
    const next = step(delta)
    if (shelfRef.current?.contains(document.activeElement)) {
      cartridges.current[next]?.focus({ preventScroll: true })
    }
  }

  const choose = (index: number) => {
    // Si acaba de entrar solo, quien lo pulsa quería ponerlo, no sacarlo.
    const justLoaded = performance.now() - demoAt.current < 800
    load(selected === index && !justLoaded ? null : index)
    // En pantallas pequeñas los cartuchos pueden quedar lejos de la pantalla.
    const box = screenRef.current?.getBoundingClientRect()
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      screenRef.current?.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <div
      ref={roomRef}
      className={cx(styles.room, project && styles.on)}
      style={{ '--project': project?.color ?? '#c5efcb' } as CSSProperties}
      role="group"
      aria-label={t.projects.console}
      onKeyDown={handleKeys}
      onPointerMove={tilt}
    >
      <div className={styles.light} aria-hidden="true" />
      <div className={styles.floor} aria-hidden="true" />

      <div className={cx('page-container', styles.layout)}>
        <div ref={deviceRef} className={styles.device}>
          <div className={styles.body}>
            {/* Va detrás de la carcasa: solo asoma por arriba, como en la ranura real. */}
            <div ref={slotRef} aria-hidden="true" className={cx(styles.slot, !project && styles.slotEmpty)}>
              {project ? <Cartridge project={project} /> : null}
            </div>

            {LAYERS.map((layer) => (
              <span
                key={layer}
                className={styles.layer}
                style={{ '--layer': layer } as CSSProperties}
                aria-hidden="true"
              />
            ))}

            <div className={styles.shell}>
              <div className={styles.pad}>
                <span className={styles.padBar} aria-hidden="true" />
                <button type="button" className={styles.padLeft} aria-label={t.projects.previous} onClick={() => step(-1)}>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M9 1v10L2 6z" /></svg>
                </button>
                <button type="button" className={styles.padRight} aria-label={t.projects.next} onClick={() => step(1)}>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1v10l7-5z" /></svg>
                </button>
              </div>

              <div className={styles.bezel}>
                <div ref={screenRef} className={styles.screen}>
                  {project ? (
                    <div key={project.slug} className={styles.picture}>
                      {project.image ? (
                        <img
                          src={project.image.src}
                          srcSet={`${project.image.srcSmall} 800w, ${project.image.src} 1600w`}
                          sizes="(min-width: 64rem) 40rem, 92vw"
                          width={project.image.width}
                          height={project.image.height}
                          alt={`${t.projects.screenshot} ${project.name}`}
                          decoding="async"
                        />
                      ) : null}
                      <p className={styles.loading} aria-hidden="true">{project.name}</p>
                    </div>
                  ) : (
                    <div className={styles.boot}>
                      <img src={portrait} width="128" height="128" alt="" />
                      <p>
                        <strong>Renzo</strong>
                        <span>{t.projects.choose}</span>
                      </p>
                    </div>
                  )}
                </div>
                <p className={styles.brand} aria-hidden="true">
                  <span className={styles.lamp} />
                  RENZO
                </p>
              </div>

              {/* Atajos para el ratón: los mismos enlaces están, con texto, en la ficha. */}
              <div className={styles.buttons} aria-hidden="true">
                <a
                  className={cx(styles.button, styles.a)}
                  href={project?.demo}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={-1}
                  title={project?.demo && t.projects.demo}
                >
                  A
                </a>
                <a
                  className={cx(styles.button, styles.b)}
                  href={project?.repo}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={-1}
                  title={project?.repo && t.projects.repo}
                >
                  B
                </a>
              </div>
            </div>
          </div>
        </div>

        <ul ref={shelfRef} className={styles.shelf} aria-label={t.projects.cartridges}>
          {items.map((item, index) => (
            <li key={item.slug}>
              <button
                ref={(node) => {
                  cartridges.current[index] = node
                }}
                type="button"
                className={styles.pick}
                aria-pressed={selected === index}
                onClick={() => choose(index)}
              >
                <Cartridge project={item} />
              </button>
            </li>
          ))}
        </ul>

        {/* Todas ocupan la misma celda: cambiar de proyecto no mueve la página. */}
        <div className={styles.sheets}>
          <div className={cx(styles.sheet, project && styles.sheetHidden)}>
            <h3 className={styles.title}>{t.projects.choose}</h3>
            <p className="mt-4 max-w-[46ch] text-base leading-[1.6] text-text">{t.projects.chooseText}</p>
          </div>
          {items.map((item, index) => (
            <div key={item.slug} className={cx(styles.sheet, selected !== index && styles.sheetHidden)}>
              <ProjectSheet project={item} />
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{project?.name}</p>
      </div>
    </div>
  )
}
