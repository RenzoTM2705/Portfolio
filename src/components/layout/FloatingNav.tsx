import { useEffect, useRef, useState } from 'react'
import { profile } from '../../content/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLanguage } from '../../i18n/LanguageContext'
import type { Page } from '../../i18n/LanguageProvider'
import { sectionHref } from '../../lib/links'
import { cx } from '../../lib/cx'
import { Icon } from '../ui/Icon'
import { CvLink } from './CvLink'
import { LanguageToggle } from './LanguageToggle'

const SECTION_IDS = ['inicio', 'sobre-mi', 'proyectos', 'contacto'] as const

const navLinkClass =
  'relative inline-flex min-h-[2.2rem] items-center rounded-full px-[0.7rem] py-[0.4rem] text-[0.72rem] font-[650] leading-none tracking-[0.02em] whitespace-nowrap transition-colors duration-200 hover:bg-surface-strong hover:text-text'

const iconLinkClass =
  'grid size-[2.25rem] place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-strong hover:text-highlight'

const mobileBrandClass =
  'flex min-h-[2.75rem] items-center gap-[0.65rem] text-[0.72rem] font-bold uppercase tracking-[0.12em]'

const mobileBrandMarkClass = 'grid size-[2.1rem] place-items-center'

function BrandMark() {
  return (
    <img
      src="/Renzo-Logo-R.webp"
      alt=""
      width={583}
      height={583}
      className="h-[1.85rem] w-auto"
      decoding="async"
    />
  )
}

export function FloatingNav({ page = 'home' }: { page?: Page }) {
  const { t } = useLanguage()
  const tracked = useActiveSection(SECTION_IDS)
  // Fuera de inicio no hay secciones que seguir: la página actual es Proyectos.
  const active = page === 'home' ? tracked : 'proyectos'
  const current = page === 'home' ? 'location' : 'page'
  const href = (id: string) => sectionHref(page, id)
  const [menuOpen, setMenuOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement | null>(null)

  const sections = [
    { id: 'inicio', label: t.nav.home },
    { id: 'sobre-mi', label: t.nav.about },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'contacto', label: t.nav.contact },
  ] as const

  const currentLabel = sections.find((section) => section.id === active)?.label ?? t.nav.home

  useEffect(() => {
    if (!menuOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const panel = panelRef.current

    document.body.style.overflow = 'hidden'

    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const firstFocusable = focusables()[0]
    const focusTimer = window.setTimeout(() => firstFocusable?.focus(), 0)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const items = focusables()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav
        className="fixed left-1/2 top-[1.15rem] z-[var(--z-nav)] flex w-max max-w-[calc(100vw_-_2rem)] -translate-x-1/2 items-center gap-[0.3rem] rounded-full border border-line bg-bg/76 px-2 py-[0.42rem] shadow-[0_18px_50px_rgb(0_0_0_/_28%)] backdrop-blur-[20px] backdrop-saturate-[1.2] max-xl:hidden"
        aria-label={t.nav.label}
      >
        <a
          className="mr-[0.1rem] grid size-[2.35rem] place-items-center rounded-full transition-opacity duration-200 hover:opacity-80"
          href={href('inicio')}
          aria-label={t.nav.home}
        >
          <BrandMark />
        </a>

        <ul className="flex items-center gap-[0.05rem]">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                className={cx(
                  navLinkClass,
                  active === section.id
                    ? 'text-highlight'
                    : 'text-muted',
                )}
                href={href(section.id)}
                aria-current={active === section.id ? current : undefined}
              >
                {section.label}
                {active === section.id ? (
                  <span
                    className="absolute bottom-[0.1rem] left-1/2 size-[0.24rem] -translate-x-1/2 rounded-full bg-current"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            </li>
          ))}
        </ul>

        <span className="mx-[0.3rem] h-[1.15rem] w-px bg-line" aria-hidden="true" />

        <a
          className={iconLinkClass}
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label={t.nav.github}
        >
          <Icon name="github" size={16} />
        </a>

        <a
          className={iconLinkClass}
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={t.nav.linkedin}
        >
          <Icon name="linkedin" size={16} />
        </a>

        <CvLink variant="nav" className={cx(navLinkClass, 'text-muted')} />

        <span className="mx-[0.3rem] h-[1.15rem] w-px bg-line" aria-hidden="true" />

        <LanguageToggle />
      </nav>

      <div className="fixed left-[var(--gutter)] right-[var(--gutter)] top-[0.8rem] z-[var(--z-nav)] hidden items-center justify-between rounded-full border border-line bg-bg/78 py-[0.35rem] pl-[0.5rem] pr-[0.4rem] shadow-[0_18px_50px_rgb(0_0_0_/_24%)] backdrop-blur-[20px] backdrop-saturate-[1.2] max-xl:flex">
        <a className={mobileBrandClass} href={href('inicio')} aria-label={t.nav.home}>
          <span className={mobileBrandMarkClass} aria-hidden="true">
            <BrandMark />
          </span>
          <span aria-live="polite">{currentLabel}</span>
        </a>

        <button
          type="button"
          className="inline-flex min-h-[2.75rem] items-center gap-[0.55rem] rounded-full border border-line py-[0.35rem] pl-[0.4rem] pr-[0.7rem] text-[0.7rem] font-[650] tracking-[0.03em] text-text"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? t.nav.close : t.nav.menu}</span>
          <span
            className="grid size-[1.8rem] place-items-center rounded-full bg-highlight text-bg"
            aria-hidden="true"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={15} />
          </span>
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[var(--z-menu)] grid grid-rows-[auto_1fr_auto] bg-bg px-[var(--gutter)] pb-6 pt-4 animate-[panelIn_320ms_var(--ease-out)] xl:hidden"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.label}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgb(197_239_203_/_10%),transparent_30%)]"
            aria-hidden="true"
          />

          <div className="relative z-[1] flex items-center justify-between pb-6 pt-[0.35rem]">
            <span className={mobileBrandClass}>
              <span className={mobileBrandMarkClass} aria-hidden="true">
                <BrandMark />
              </span>
              <span>{t.hero.role}</span>
            </span>

            <button
              type="button"
              className="grid size-[2.75rem] place-items-center rounded-full border border-line-strong text-text"
              onClick={closeMenu}
              aria-label={t.nav.close}
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav className="relative z-[1]" aria-label={t.nav.label}>
            <ul className="flex flex-col justify-center gap-[0.1rem] py-4">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    className={cx(
                      'flex items-baseline gap-4 border-b border-line py-[0.55rem] font-body text-[clamp(1.7rem,7.5vw,2.9rem)] font-bold leading-[1.15] tracking-[-0.015em]',
                      active === section.id ? 'text-highlight' : 'text-text',
                    )}
                    href={href(section.id)}
                    aria-current={active === section.id ? current : undefined}
                    onClick={closeMenu}
                  >
                    <span
                      className="font-body text-[0.65rem] font-[650] tracking-[0.12em] text-muted"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-[1] flex flex-wrap items-center gap-x-5 gap-y-[0.85rem] border-t border-line pt-5">
            <CvLink variant="button" onClick={closeMenu} />
            <a
              className="inline-flex items-center gap-[0.45rem] text-[0.78rem] font-[650] text-muted hover:text-highlight"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <Icon name="github" size={15} />
              {t.nav.github}
            </a>
            <a
              className="inline-flex items-center gap-[0.45rem] text-[0.78rem] font-[650] text-muted hover:text-highlight"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <Icon name="linkedin" size={15} />
              {t.nav.linkedin}
            </a>
            <LanguageToggle />
          </div>
        </div>
      ) : null}
    </>
  )
}
