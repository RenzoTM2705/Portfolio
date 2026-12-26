import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { TechIcon } from '../../components/ui/TechIcon'
import { technologies } from '../../content/technologies'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { SceneBoundary } from '../../three/SceneBoundary'
import { hasWebGL, useReducedMotion } from '../../three/support'
import { useOnScreen } from '../../three/useOnScreen'
import type { RingState } from './TechScene'

const TechScene = lazy(() => import('./TechScene'))

const STEP = (Math.PI * 2) / technologies.length
const AUTO_SPEED = -0.16
const RADIANS_PER_PIXEL = 0.0032
const DRAG_THRESHOLD = 6
/** Tiempo con el cursor encima antes de traer un logotipo al centro. */
const DWELL = 230
/** Al girar el anillo cambia lo que hay bajo el cursor: hasta moverlo esto, no cuenta. */
const REARM_DISTANCE = 48

/** Respaldo sin 3D: la misma información como lista. */
function TechList() {
  return (
    <ul className="page-container flex flex-wrap gap-x-8 gap-y-4 border-y border-line py-6">
      {technologies.map(({ id, name }) => (
        <li key={id} className="inline-flex items-center gap-2 text-sm font-semibold text-text">
          <TechIcon id={id} size={18} className="text-accent" />
          {name}
        </li>
      ))}
    </ul>
  )
}

export function TechCarousel() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const ringRef = useRef<RingState>({
    angle: 0,
    velocity: 0,
    target: null,
    hovered: -1,
    dragging: false,
    paused: false,
  })
  const dragRef = useRef({ id: -1, x: 0, time: 0, travelled: 0 })
  const { near, visible } = useOnScreen(rootRef)
  const [active, setActive] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)

  const dwellRef = useRef<{ index: number; timer: number; x: number; y: number; lock: boolean }>({
    index: -1,
    timer: 0,
    x: 0,
    y: 0,
    lock: false,
  })

  const cancelDwell = useCallback(() => {
    window.clearTimeout(dwellRef.current.timer)
    dwellRef.current.index = -1
    ringRef.current.hovered = -1
  }, [])
  useEffect(() => cancelDwell, [cancelDwell])

  /** Trae el logotipo al centro por el camino más corto. */
  const select = useCallback((index: number) => {
    const ring = ringRef.current
    const turn = Math.PI * 2
    const goal = -index * STEP
    ring.target = goal + Math.round((ring.angle - goal) / turn) * turn
    ring.hovered = -1
    setActive(index)
  }, [])

  const release = useCallback(() => {
    cancelDwell()
    dwellRef.current.lock = false
    ringRef.current.target = null
    setActive(null)
  }, [cancelDwell])

  const handleHover = useCallback(
    (index: number | null, x: number, y: number) => {
      const dwell = dwellRef.current
      if (ringRef.current.dragging) return
      if (index === null) {
        cancelDwell()
        return
      }
      if (dwell.lock) {
        if (Math.hypot(x - dwell.x, y - dwell.y) < REARM_DISTANCE) return
        dwell.lock = false
      }
      dwell.x = x
      dwell.y = y
      if (dwell.index === index) return

      window.clearTimeout(dwell.timer)
      dwell.index = index
      ringRef.current.hovered = index
      dwell.timer = window.setTimeout(() => {
        dwell.index = -1
        dwell.lock = true
        select(index)
      }, DWELL)
    },
    [cancelDwell, select],
  )

  const handleTap = useCallback(
    (index: number) => {
      cancelDwell()
      dwellRef.current.lock = true
      select(index)
    },
    [cancelDwell, select],
  )
  const handleFailure = useCallback(() => setFailed(true), [])

  if (failed || !hasWebGL()) {
    return (
      <div className="mt-[clamp(3rem,7vw,5rem)]" role="group" aria-label={t.about.techLabel}>
        <TechList />
      </div>
    )
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    dragRef.current = { id: event.pointerId, x: event.clientX, time: event.timeStamp, travelled: 0 }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (drag.id !== event.pointerId) return
    const distance = event.clientX - drag.x
    const seconds = Math.max((event.timeStamp - drag.time) / 1000, 0.001)
    drag.travelled += Math.abs(distance)
    drag.x = event.clientX
    drag.time = event.timeStamp

    const ring = ringRef.current
    if (!ring.dragging) {
      if (drag.travelled < DRAG_THRESHOLD) return
      // Se captura al superar el umbral para no robar el clic a los logotipos.
      ring.dragging = true
      release()
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    ring.angle += distance * RADIANS_PER_PIXEL
    ring.velocity = Math.max(-4, Math.min(4, (distance * RADIANS_PER_PIXEL) / seconds))
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.id !== event.pointerId) return
    dragRef.current.id = -1
    ringRef.current.dragging = false
    // Soltar tras quedarse quieto no debe lanzar el anillo.
    if (event.timeStamp - dragRef.current.time > 80) ringRef.current.velocity = 0
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      release()
      return
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()

    const ring = ringRef.current
    const count = technologies.length
    const front = Math.round(-ring.angle / STEP)
    const index =
      active === null ? front : active + (event.key === 'ArrowRight' ? 1 : -1)
    cancelDwell()
    select(((index % count) + count) % count)
  }

  const name = active === null ? '' : technologies[active].name

  return (
    <div className="mt-[clamp(1.5rem,4vw,3rem)]">
      <ul className="sr-only">
        {technologies.map(({ id, name: label }) => (
          <li key={id}>{label}</li>
        ))}
      </ul>

      <div
        ref={rootRef}
        className="relative h-[clamp(22rem,58vh,34rem)] cursor-grab touch-pan-y select-none overflow-clip focus-visible:-outline-offset-4 active:cursor-grabbing"
        role="group"
        aria-label={t.about.techLabel}
        aria-describedby="tech-hint"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && !ringRef.current.dragging) release()
        }}
        onBlur={release}
      >
        {near ? (
          <div className="absolute inset-0 [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)]">
          <SceneBoundary onError={handleFailure}>
            <Suspense fallback={null}>
              <TechScene
                active={active}
                ringRef={ringRef}
                labelRef={labelRef}
                autoSpeed={reducedMotion ? 0 : AUTO_SPEED}
                visible={visible}
                onHover={handleHover}
                onSelect={handleTap}
                onLost={handleFailure}
              />
            </Suspense>
          </SceneBoundary>
          </div>
        ) : null}

        <p
          ref={labelRef}
          aria-live="polite"
          className={cx(
            'pointer-events-none absolute left-0 top-0 whitespace-nowrap text-xl font-bold tracking-[-0.02em] text-text transition-opacity duration-200',
            active === null ? 'opacity-0' : 'opacity-100',
          )}
        >
          {name}
        </p>
      </div>

      <div className="page-container flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4">
        <p id="tech-hint" className="text-sm text-muted">
          {t.about.techHint}
        </p>
        <button
          type="button"
          className="min-h-11 rounded-full border border-line-strong px-4 text-sm font-semibold text-accent transition-colors duration-200 hover:border-warm hover:text-warm aria-pressed:border-transparent aria-pressed:bg-highlight aria-pressed:text-bg motion-reduce:hidden"
          aria-pressed={paused}
          onClick={() => {
            ringRef.current.paused = !paused
            setPaused(!paused)
          }}
        >
          {paused ? t.about.techResume : t.about.techPause}
        </button>
      </div>
    </div>
  )
}
