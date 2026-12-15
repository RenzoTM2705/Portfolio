import { projects, type Project } from '../../content/projects'
import { useInView } from '../../hooks/useInView'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { Icon } from '../../components/ui/Icon'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { ProjectThumbnail } from './ProjectThumbnail'

const linkClass =
  'inline-flex min-h-11 items-center gap-[0.4rem] text-sm font-semibold text-text underline decoration-line-strong underline-offset-[0.3em] transition-colors duration-200 hover:text-highlight hover:decoration-highlight'

function ProjectRow({ project }: { project: Project }) {
  const { t, tx } = useLanguage()
  const { ref, inView } = useInView<HTMLLIElement>()

  return (
    <li
      ref={ref}
      className={cx(
        'group grid grid-cols-1 gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6 border-t border-line py-[clamp(2rem,4vw,3rem)] transition-[opacity,translate] duration-700 ease-out first:border-t-0 first:pt-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
    >
      <ProjectThumbnail
        project={project}
        className="rounded-md border border-line transition-colors duration-300 group-hover:border-line-strong"
      />

      <article className="min-w-0" aria-labelledby={`project-${project.slug}`}>
        <p className="text-sm text-muted">
          {project.year}
          {project.status ? <> · {tx(project.status)}</> : null}
        </p>

        <h3
          id={`project-${project.slug}`}
          className="mt-2 font-body text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.025em] text-highlight"
        >
          {project.name}
        </h3>

        <p className="mt-3 max-w-[34rem] text-base leading-[1.65] text-muted">
          {tx(project.description)}
        </p>

        <p className="mt-4 max-w-[34rem] text-sm leading-[1.6] text-accent">
          <span className="sr-only">{t.projects.tech}: </span>
          {project.tech.join(' / ')}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-6">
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

export function Projects() {
  const { t } = useLanguage()

  return (
    <section id="proyectos" className="section-shell" aria-labelledby="projects-title">
      <div className="page-container">
        <SectionHeading id="projects-title" title={t.projects.title} intro={t.projects.intro} />

        <ol className="grid">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ol>
      </div>
    </section>
  )
}
