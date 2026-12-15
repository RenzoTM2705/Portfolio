import { projects, type Project } from '../../content/projects'
import { useInView } from '../../hooks/useInView'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { PROJECTS_PAGE_PATH } from '../../lib/links'
import { Icon } from '../../components/ui/Icon'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { ProjectThumbnail } from './ProjectThumbnail'

const linkClass =
  'inline-flex min-h-11 items-center gap-[0.4rem] text-sm font-semibold text-text underline decoration-line-strong underline-offset-[0.3em] transition-colors duration-200 hover:text-highlight hover:decoration-highlight'

/**
 * Único momento animado de la página: la captura se descubre de abajo arriba
 * al entrar en pantalla. El texto está visible desde el principio.
 */
const revealClass = (inView: boolean) =>
  cx(
    'transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:[clip-path:none]',
    inView ? '[clip-path:inset(0)]' : '[clip-path:inset(100%_0_0_0)]',
  )

function ProjectRow({ project }: { project: Project }) {
  const { t, tx } = useLanguage()
  const { ref, inView } = useInView<HTMLLIElement>()
  const featured = Boolean(project.featured)

  return (
    <li
      ref={ref}
      className={cx(
        'group grid min-w-0 grid-cols-1 content-start',
        featured
          ? 'gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6 md:col-span-2 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center'
          : 'gap-y-5',
      )}
    >
      <ProjectThumbnail
        project={project}
        sizes={featured ? '(min-width: 47.5rem) 56vw, 100vw' : '(min-width: 47.5rem) 46vw, 100vw'}
        className={cx(
          'rounded-md border border-line transition-colors duration-300 group-hover:border-line-strong',
          revealClass(inView),
        )}
      />

      <article className="min-w-0" aria-labelledby={`project-${project.slug}`}>
        <p className="text-sm text-muted tabular-nums">
          {project.year}
          {project.status ? <> · {tx(project.status)}</> : null}
        </p>

        <h3
          id={`project-${project.slug}`}
          className={cx(
            'mt-2 font-body font-bold leading-[1.08] tracking-[-0.025em] text-highlight',
            featured
              ? 'text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]'
              : 'text-[clamp(1.4rem,1.15rem+1vw,1.85rem)]',
          )}
        >
          {project.name}
        </h3>

        <p className="mt-3 max-w-[60ch] text-base leading-[1.65] text-muted">
          {tx(project.description)}
        </p>

        <p className="mt-4 max-w-[60ch] text-sm leading-[1.6] text-accent">
          <span className="sr-only">{t.projects.tech}: </span>
          {project.tech.join(' / ')}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-6">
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
      </article>
    </li>
  )
}

/** Lista de proyectos: los destacados ocupan dos columnas y el resto fluye en rejilla, en el mismo orden. */
export function ProjectList({ items }: { items: readonly Project[] }) {
  return (
    <ol className="grid grid-cols-1 gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-[clamp(3rem,6vw,5rem)] md:grid-cols-2">
      {items.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </ol>
  )
}

/** En inicio se muestran solo los primeros; el resto está en la página de proyectos. */
export const HOME_PROJECT_LIMIT = 4

export function Projects() {
  const { t } = useLanguage()
  const visible = projects.slice(0, HOME_PROJECT_LIMIT)

  return (
    <section id="proyectos" className="section-shell" aria-labelledby="projects-title">
      <div className="page-container">
        <SectionHeading id="projects-title" title={t.projects.title} intro={t.projects.intro} />

        <ProjectList items={visible} />

        <div className="mt-[clamp(3rem,6vw,4.5rem)] flex border-t border-line pt-6">
          <a
            className="group/all inline-flex min-h-11 items-center gap-3 text-lg font-semibold text-highlight transition-colors duration-200 hover:text-text"
            href={PROJECTS_PAGE_PATH}
          >
            {t.projects.viewAll}
            <span className="text-sm font-medium text-muted tabular-nums">({projects.length})</span>
            <Icon
              name="arrow-right"
              size={18}
              className="transition-transform duration-300 ease-out group-hover/all:translate-x-1 motion-reduce:transition-none"
            />
          </a>
        </div>
      </div>
    </section>
  )
}