import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import type { Page } from '../../i18n/LanguageProvider'
import { sectionHref } from '../../lib/links'
import { Icon } from '../ui/Icon'

const currentYear = new Date().getFullYear()

export function Footer({ page = 'home' }: { page?: Page }) {
  const { t } = useLanguage()
  const href = (id: string) => sectionHref(page, id)
  const year = currentYear

  return (
    <footer className="relative border-t border-line pb-8 pt-[clamp(3rem,6vw,5rem)]">
      <div className="page-container">
        <div className="grid grid-cols-[1fr_auto] items-start gap-[clamp(1.5rem,4vw,4rem)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_auto]">
          <div className="grid gap-[0.65rem]">
            <a
              className="w-fit transition-opacity duration-200 hover:opacity-80"
              href={href('inicio')}
              aria-label={t.nav.home}
            >
              <img
                src="/Renzo-Logo-R.webp"
                alt=""
                width={583}
                height={583}
                className="h-[clamp(2.5rem,5vw,4rem)] w-auto"
                loading="lazy"
                decoding="async"
              />
            </a>

          </div>

          <nav
            className="col-span-full row-start-2 flex flex-wrap gap-x-5 gap-y-[0.65rem] md:col-span-1 md:row-start-auto"
            aria-label={t.nav.label}
          >
            <a
              className="text-xs font-[650] tracking-[0.03em] text-muted transition-colors duration-200 hover:text-highlight"
              href={href('sobre-mi')}
            >
              {t.nav.about}
            </a>
            <a
              className="text-xs font-[650] tracking-[0.03em] text-muted transition-colors duration-200 hover:text-highlight"
              href={href('proyectos')}
            >
              {t.nav.projects}
            </a>
            <a
              className="text-xs font-[650] tracking-[0.03em] text-muted transition-colors duration-200 hover:text-highlight"
              href={href('contacto')}
            >
              {t.nav.contact}
            </a>
            <a
              className="text-xs font-[650] tracking-[0.03em] text-muted transition-colors duration-200 hover:text-highlight"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              {t.nav.github}
            </a>
          </nav>

          <div className="flex gap-2">
            <a
              className="grid size-[2.75rem] place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-highlight"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label={t.nav.github}
            >
              <Icon name="github" size={17} />
            </a>
            <a
              className="grid size-[2.75rem] place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-highlight"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={t.nav.linkedin}
            >
              <Icon name="linkedin" size={17} />
            </a>
          </div>
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-5 text-xs text-muted">
          <p>© {year} Renzo.</p>
          <p>{t.footer.builtWith}</p>
          <a
            className="inline-flex items-center gap-[0.4rem] font-[650] text-accent hover:text-highlight"
            href="#inicio"
          >
            {t.footer.backToTop}
            <Icon name="arrow-up" size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
