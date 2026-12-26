import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { techColor } from '../../content/techIcons'
import { technologies } from '../../content/technologies'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { TechIcon } from '../../components/ui/TechIcon'
import styles from './TechMarquee.module.css'

const AUTO_SPEED = 60
const RESUME_DELAY = 1600
const TOUCH_RESUME_DELAY = 2200
const KEY_STEP = 140
/** Movimiento máximo para considerar un toque y no un arrastre. */
const TAP_DISTANCE = 8

type TechGroupProps = { copy: string; selected: string | null }

function TechGroup({ copy, selected }: TechGroupProps) {
  return technologies.map(({ id, name }) => {
    const key = `${copy}-${id}`
    return (
      <span
        key={key}
        data-tech={key}
        className={cx(styles.item, selected === key && styles.selected)}
        style={{ '--tech': techColor(id) } as CSSProperties}
      >
        <TechIcon id={id} className={styles.icon} />
        <span className={styles.name}>{name}</span>
      </span>
    )
  })
}

export function TechMarquee() {
  const { t } = useLanguage()
  const [manualPaused, setManualPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  /** En táctil no hay cursor: se elige tocando. */
  const [selected, setSelected] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const groupRef = useRef<HTMLDivElement | null>(null)
  const offsetRef = useRef(0)
  const widthRef = useRef(0)
  const manualPausedRef = useRef(false)
  const hoverPausedRef = useRef(false)
  const draggingRef = useRef(false)
  const selectedRef = useRef(false)
  const resumeAtRef = useRef(0)
  const dragRef = useRef({ pointerId: -1, startX: 0, startOffset: 0, pointerType: '', tech: '' })

  useEffect(() => {
    manualPausedRef.current = manualPaused
  }, [manualPaused])

  const select = (key: string | null) => {
    selectedRef.current = key !== null
    setSelected(key)
  }

  // Mantiene el desplazamiento dentro de una copia para que el bucle no tenga saltos.
  const normalize = useCallback((value: number) => {
    const width = widthRef.current
    if (!width) return 0

    const remainder = value % width
    return remainder > 0 ? remainder - width : remainder
  }, [])

  const applyOffset = useCallback(() => {
    const track = trackRef.current
    if (track) track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      offsetRef.current = 0
      if (trackRef.current) trackRef.current.style.transform = ''
      return
    }

    const measure = () => {
      widthRef.current = groupRef.current?.offsetWidth ?? 0
      offsetRef.current = normalize(offsetRef.current)
      applyOffset()
    }

    measure()

    const observer = new ResizeObserver(measure)
    if (groupRef.current) observer.observe(groupRef.current)

    let frame = 0
    let last = performance.now()

    const step = (now: number) => {
      const delta = Math.min(Math.max((now - last) / 1000, 0), 0.05)
      last = now

      if (
        !manualPausedRef.current &&
        !hoverPausedRef.current &&
        !selectedRef.current &&
        !draggingRef.current &&
        now >= resumeAtRef.current
      ) {
        offsetRef.current = normalize(offsetRef.current - AUTO_SPEED * delta)
        applyOffset()
      }

      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [applyOffset, normalize, reducedMotion])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || reducedMotion || !widthRef.current) return

    draggingRef.current = true
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      pointerType: event.pointerType,
      tech: (event.target as Element).closest<HTMLElement>('[data-tech]')?.dataset.tech ?? '',
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || event.pointerId !== dragRef.current.pointerId) return

    if (Math.abs(event.clientX - dragRef.current.startX) > TAP_DISTANCE) {
      setDragging(true)
      select(null)
    }
    offsetRef.current = normalize(
      dragRef.current.startOffset + (event.clientX - dragRef.current.startX),
    )
    applyOffset()
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || event.pointerId !== dragRef.current.pointerId) return

    const { pointerType, startX, tech } = dragRef.current
    if (
      event.type === 'pointerup' &&
      pointerType !== 'mouse' &&
      Math.abs(event.clientX - startX) <= TAP_DISTANCE
    ) {
      select(tech && tech !== selected ? tech : null)
    }
    draggingRef.current = false
    setDragging(false)
    dragRef.current.pointerId = -1
    resumeAtRef.current =
      performance.now() +
      (dragRef.current.pointerType === 'touch' ? TOUCH_RESUME_DELAY : RESUME_DELAY)

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') hoverPausedRef.current = true
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') hoverPausedRef.current = false
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? -1 : 1
    offsetRef.current = normalize(offsetRef.current + direction * KEY_STEP)
    applyOffset()
    resumeAtRef.current = performance.now() + RESUME_DELAY
  }

  return (
    <div>
      <div
        className={cx(
          styles.viewport,
          dragging && styles.dragging,
          !reducedMotion && 'cursor-grab active:cursor-grabbing',
        )}
        role="group"
        aria-label={t.about.techLabel}
        tabIndex={reducedMotion ? undefined : 0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
      >
        <div
          ref={trackRef}
          className="flex w-max will-change-transform motion-reduce:w-full motion-reduce:flex-wrap"
        >
          <div className={styles.group} ref={groupRef}>
            <TechGroup copy="a" selected={selected} />
          </div>
          <div className={styles.group} aria-hidden="true">
            <TechGroup copy="b" selected={selected} />
          </div>
        </div>
      </div>

      <div className="mt-[0.9rem] flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        <button
          type="button"
          className="rounded-full border border-line px-[0.65rem] py-[0.3rem] text-xs font-[650] tracking-[0.02em] text-accent transition-colors duration-200 hover:border-accent hover:text-highlight aria-pressed:border-transparent aria-pressed:bg-highlight aria-pressed:text-bg motion-reduce:hidden"
          aria-pressed={manualPaused}
          onClick={() => setManualPaused((value) => !value)}
        >
          {manualPaused ? t.about.techResume : t.about.techPause}
        </button>
      </div>
    </div>
  )
}
