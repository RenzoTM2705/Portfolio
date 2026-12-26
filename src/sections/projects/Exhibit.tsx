import type { CSSProperties, FocusEvent, PointerEvent } from 'react'
import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { Icon } from '../../components/ui/Icon'
import { ProjectThumbnail } from './ProjectThumbnail'
import styles from './Gallery.module.css'

const linkClass =
  'inline-flex min-h-11 items-center gap-[0.4rem] text-sm font-semibold text-text underline decoration-line-strong underline-offset-[0.3em] transition-colors duration-200 hover:text-warm hover:decoration-warm'

type ExhibitProps = {
  project: Project
  index: number
  /** La pieza está en plano y muestra su ficha. */
  active: boolean
  /** Señalar con el ratón: la galería decide cuándo activarla. */
  onHover: (index: number) => void
  onActivate: (index: number) => void
  onDeactivate: () => void
  /** Foco de teclado: además de activarla, hay que llevar la sala hasta ella. */
  onReach: (index: number) => void
  itemRef: (node: HTMLLIElement | null) => void
}

/** Una obra: marco con grosor real, captura al frente, luz propia y su ficha. */
export function Exhibit({
  project,
  index,
  active,
  onHover,
  onActivate,
  onDeactivate,
  onReach,
  itemRef,
}: ExhibitProps) {
  const { t, tx } = useLanguage()

  return (
    <li
      ref={itemRef}
      className={cx(
        styles.exhibit,
        index % 2 === 0 ? styles.left : styles.right,
        project.featured && styles.featured,
        active && styles.active,
      )}
      style={{ '--i': index } as CSSProperties}
      onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && onHover(index)}
      onPointerMove={(event: PointerEvent) => event.pointerType === 'mouse' && onHover(index)}
      onFocus={(event: FocusEvent<HTMLLIElement>) => {
        onActivate(index)
        if (event.target.matches(':focus-visible')) onReach(index)
      }}
      onBlur={(event: FocusEvent<HTMLLIElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onDeactivate()
      }}
    >
      <div className={styles.beam} aria-hidden="true" />

      <div className={styles.float}>
        <div className={styles.frame}>
          <span className={cx(styles.side, styles.sideLeft)} aria-hidden="true" />
          <span className={cx(styles.side, styles.sideRight)} aria-hidden="true" />
          <span className={cx(styles.side, styles.sideTop)} aria-hidden="true" />
          <span className={cx(styles.side, styles.sideBottom)} aria-hidden="true" />
          <div className={styles.front}>
            <ProjectThumbnail project={project} sizes="(min-width: 64rem) 48vw, 100vw" />
            <span className={styles.sheen} aria-hidden="true" />
          </div>
        </div>
      </div>

      <article className={styles.card} aria-labelledby={`project-${project.slug}`}>
        <header>
          <h3 id={`project-${project.slug}`} className={styles.name}>
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-muted tabular-nums">
            {project.year}
            {project.status ? <> · {tx(project.status)}</> : null}
          </p>
        </header>

        <div className={styles.details}>
          <p className="max-w-[56ch] text-base leading-[1.6] text-text">
            {tx(project.description)}
          </p>
          <p className="mt-3 text-sm leading-[1.6] text-accent">
            <span className="sr-only">{t.projects.tech}: </span>
            {project.tech.join(' / ')}
          </p>
          <div className="mt-1 flex flex-wrap gap-x-6">
            {project.demo ? (
              <a className={linkClass} href={project.demo} target="_blank" rel="noreferrer">
                {t.projects.demo}
                <Icon name="arrow-up-right" size={14} />
              </a>
            ) : null}
            {project.repo ? (
              <a className={linkClass} href={project.repo} target="_blank" rel="noreferrer">
                <Icon name="github" size={14} />
                {t.projects.repo}
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </li>
  )
}
