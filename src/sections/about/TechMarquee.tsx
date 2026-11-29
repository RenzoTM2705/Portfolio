import { useEffect, useRef, useState } from 'react'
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

export function TechMarquee() {
  const { t } = useLanguage()
  const [touchPaused, setTouchPaused] = useState(false)
  const [manualPaused, setManualPaused] = useState(false)
  const timer = useRef<number | null>(null)

  const paused = touchPaused || manualPaused

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const pauseForTouch = () => {
    setTouchPaused(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setTouchPaused(false), 2200)
  }

  return (
    <div>
      <div
        className={cx(
          'group/marquee relative cursor-default overflow-hidden border-y border-line py-[1.15rem]',
          "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[1] before:w-[clamp(2rem,8vw,8rem)] before:bg-[linear-gradient(90deg,var(--color-bg),transparent)] before:content-['']",
          "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[1] after:w-[clamp(2rem,8vw,8rem)] after:bg-[linear-gradient(270deg,var(--color-bg),transparent)] after:content-['']",
        )}
        role="group"
        aria-label={t.about.techLabel}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') pauseForTouch()
        }}
      >
        <div
          className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap"
          data-paused={paused || undefined}
        >
          <div className={groupClass}>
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
