import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { Icon } from '../../components/ui/Icon'
import styles from './Console.module.css'

/** Ficha del proyecto cargado. A y B son los mismos botones que en la consola. */
export function ProjectSheet({ project }: { project: Project }) {
  const { t, tx } = useLanguage()

  return (
    <article aria-labelledby={`console-${project.slug}`}>
      <h3 id={`console-${project.slug}`} className={styles.title}>
        {project.name}
      </h3>
      <p className="mt-2 text-sm text-muted tabular-nums">
        {project.year}
        {project.status ? <> · {tx(project.status)}</> : null}
      </p>
      <p className="mt-4 max-w-[56ch] text-base leading-[1.6] text-text">{tx(project.description)}</p>
      <p className="mt-3 text-sm leading-[1.6] text-accent">
        <span className="sr-only">{t.projects.tech}: </span>
        {project.tech.join(' / ')}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-6">
        {project.demo ? (
          <a className={styles.link} href={project.demo} target="_blank" rel="noreferrer">
            <span className={styles.key} aria-hidden="true">A</span>
            {t.projects.demo}
            <Icon name="arrow-up-right" size={14} />
          </a>
        ) : null}
        {project.repo ? (
          <a className={styles.link} href={project.repo} target="_blank" rel="noreferrer">
            <span className={styles.key} aria-hidden="true">B</span>
            {t.projects.repo}
          </a>
        ) : null}
      </div>
    </article>
  )
}
