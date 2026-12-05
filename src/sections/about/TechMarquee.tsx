import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { technologies } from '../../content/technologies'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { TechIcon } from '../../components/ui/TechIcon'

const groupClass =
  'flex shrink-0 items-center gap-[clamp(1.4rem,3vw,2.8rem)] pr-[clamp(1.4rem,3vw,2.8rem)] motion-reduce:flex-wrap motion-reduce:pr-0'

const itemHitClass =
  'group/item relative inline-flex items-center gap-[0.55rem] whitespace-nowrap text-sm font-semibold tracking-[0.01em] text-muted'

const itemVisualClass =
  'inline-flex items-center gap-[0.55rem] transition-[transform,color,text-shadow] duration-200 ease-out [&_svg]:text-accent [&_svg]:transition-[color,filter] [&_svg]:duration-200 group-hover/item:-translate-y-[0.2rem] group-hover/item:text-highlight group-hover/item:[text-shadow:0_0_0.9rem_rgb(197_239_203_/_45%)] group-hover/item:[&_svg]:text-highlight group-hover/item:[&_svg]:[filter:drop-shadow(0_0_0.45rem_rgb(197_239_203_/_70%))] motion-reduce:group-hover/item:translate-y-0'

const AUTO_SPEED = 60
const RESUME_DELAY = 1600
const TOUCH_RESUME_DELAY = 2200
const KEY_STEP = 140

export function TechMarquee() {
  const { t } = useLanguage()
  const [manualPaused, setManualPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const trackRef = useRef<HTMLDivElement | null>(null)
  const groupRef = useRef<HTMLDivElement | null>(null)
  const offsetRef = useRef(0)
  const widthRef = useRef(0)
  const manualPausedRef = useRef(false)
  const hoverPausedRef = useRef(false)
  const draggingRef = useRef(false)
  const resumeAtRef = useRef(0)
  const dragRef = useRef({ pointerId: -1, startX: 0, startOffset: 0, pointerType: '' })

  useEffect(() => {
    manualPausedRef.current = manualPaused
  }, [manualPaused])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)

    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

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
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || event.pointerId !== dragRef.current.pointerId) return

    offsetRef.current = normalize(
      dragRef.current.startOffset + (event.clientX - dragRef.current.startX),
    )
    applyOffset()
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || event.pointerId !== dragRef.current.pointerId) return

    draggingRef.current = false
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
          'relative select-none overflow-hidden border-y border-line py-[1.15rem] touch-pan-y',
          !reducedMotion && 'cursor-grab active:cursor-grabbing',
          "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[1] before:w-[clamp(2rem,8vw,8rem)] before:bg-[linear-gradient(90deg,var(--color-bg),transparent)] before:content-['']",
          "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[1] after:w-[clamp(2rem,8vw,8rem)] after:bg-[linear-gradient(270deg,var(--color-bg),transparent)] after:content-['']",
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
          <div className={groupClass} ref={groupRef}>
            {technologies.map((technology) => (
              <span className={itemHitClass} key={technology.id}>
                <span className={itemVisualClass}>
                  <TechIcon id={technology.id} size={18} />
                  {technology.name}
                </span>
              </span>
            ))}
          </div>
          <div className={cx(groupClass, 'motion-reduce:hidden')} aria-hidden="true">
            {technologies.map((technology) => (
              <span className={itemHitClass} key={`${technology.id}-duplicate`}>
                <span className={itemVisualClass}>
                  <TechIcon id={technology.id} size={18} />
                  {technology.name}
                </span>
              </span>
            ))}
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
