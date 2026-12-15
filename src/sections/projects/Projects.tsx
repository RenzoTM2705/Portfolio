import { projects, type Project } from '../../content/projects'
import { useInView } from '../../hooks/useInView'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { Icon } from '../../components/ui/Icon'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { ProjectThumbnail } from './ProjectThumbnail'

type ProjectRowProps = {
  project: Project
  index: number
}

const railPath =
  'M50 0 C 66 8, 34 17, 50 25 C 66 33, 34 42, 50 50 C 66 58, 34 67, 50 75 C 66 83, 34 92, 50 100'

function ProjectRow({ project, index }: ProjectRowProps) {
  const { t, tx } = useLanguage()
  const { ref, inView } = useInView<HTMLLIElement>()
  const side = index % 2 === 0 ? 'left' : 'right'

  return (
    <li
      ref={ref}
      className="relative z-[1] grid grid-cols-1 items-center py-[1.15rem] pl-[2.4rem] max-xs:pl-[1.9rem] xl:min-h-[28rem] xl:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] xl:py-5 xl:pl-0"
    >
      <article
        className={cx(
          'group relative w-full overflow-hidden rounded-organic border border-line transition-[opacity,transform,border-color] duration-[800ms] ease-out hover:border-line-strong motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none xl:w-[min(100%,32rem)]',
          '[background:linear-gradient(155deg,rgb(198_222_198_/_4%),transparent_42%),var(--color-bg-soft)]',
          side === 'left'
            ? 'xl:col-start-1 xl:justify-self-end'
            : 'xl:col-start-3 xl:justify-self-start',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        )}
        style={{ transitionDelay: `${Math.min(index, 3) * 70}ms` }}
        aria-labelledby={`project-${project.slug}`}
      >
        <ProjectThumbnail project={project} index={index} className="border-b border-line" />

        <div className="p-[clamp(1.15rem,2.2vw,1.6rem)]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted [&>span:first-child]:text-accent">
            <span>
              {t.projects.index} {String(index + 1).padStart(2, '0')}
            </span>
            <span>{project.year}</span>
          </div>

          <h3
            id={`project-${project.slug}`}
            className="mt-4 font-body text-2xl font-bold leading-[1.12] tracking-[-0.02em] max-xs:text-[clamp(1.75rem,8vw,2.4rem)]"
          >
            {project.name}
          </h3>

          <p className="mt-[0.8rem] text-sm leading-[1.65] text-muted">{tx(project.description)}</p>

          <ul className="mt-[1.15rem] flex flex-wrap gap-[0.35rem]" aria-label={t.projects.tech}>
            {project.tech.map((technology) => (
              <li
                className="rounded-full border border-line px-[0.55rem] py-[0.28rem] text-[0.66rem] font-semibold tracking-[0.02em] text-muted"
                key={technology}
              >
                {technology}
              </li>
            ))}
          </ul>

          <div className="mt-[1.35rem] flex flex-wrap gap-4 border-t border-line pt-4">
            {project.repo ? (
              <a
                className="inline-flex items-center gap-[0.4rem] text-xs font-bold tracking-[0.04em] text-accent transition-colors duration-200 hover:text-highlight"
                href={project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" size={14} />
                {t.projects.repo}
              </a>
            ) : null}

            {project.demo ? (
              <a
                className="inline-flex items-center gap-[0.4rem] text-xs font-bold tracking-[0.04em] text-accent transition-colors duration-200 hover:text-highlight"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="arrow-up-right" size={14} />
                {t.projects.demo}
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <span
        className={cx(
          'absolute left-0 top-[3.4rem] z-[2] size-[0.65rem] rounded-full border border-highlight bg-bg shadow-[0_0_0_0.3rem_rgb(197_239_203_/_7%)] max-xs:left-[-0.07rem] xl:relative xl:left-auto xl:top-auto xl:col-start-2 xl:justify-self-center',
          "after:absolute after:inset-[0.15rem] after:rounded-full after:bg-highlight after:content-['']",
          "xl:before:absolute xl:before:top-1/2 xl:before:h-px xl:before:w-[clamp(2.5rem,6vw,5rem)] xl:before:bg-[linear-gradient(90deg,transparent,var(--color-line-strong))] xl:before:content-['']",
          side === 'left'
            ? 'xl:before:right-full xl:before:scale-x-[-1]'
            : 'xl:before:left-full',
        )}
        aria-hidden="true"
      />
    </li>
  )
}

export function Projects() {
  const { t } = useLanguage()

  return (
    <section id="proyectos" className="section-shell" aria-labelledby="projects-title">
      <div
        className="pointer-events-none absolute left-[-12rem] top-[8%] aspect-square w-[30rem] rounded-full border border-line opacity-40"
        aria-hidden="true"
      />

      <div className="page-container relative z-[1]">
        <SectionHeading
          id="projects-title"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          intro={t.projects.intro}
        />

        <ol className="relative mt-4 grid">
          <span
            className="absolute inset-y-0 left-[0.35rem] w-px bg-[linear-gradient(var(--color-line),var(--color-line-strong),var(--color-line))] max-xs:left-[0.28rem] xl:hidden"
            aria-hidden="true"
          />

          <svg
            className="pointer-events-none absolute inset-0 z-0 size-full max-xl:hidden"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={railPath}
              fill="none"
              stroke="rgb(197 239 203 / 12%)"
              strokeWidth={5}
              vectorEffect="non-scaling-stroke"
              className="[filter:blur(3px)]"
            />
            <path
              d={railPath}
              fill="none"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </ol>
      </div>
    </section>
  )
}
