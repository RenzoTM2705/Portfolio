import { projects } from '../content/projects'
import { useLanguage } from '../i18n/LanguageContext'
import { FloatingNav } from '../components/layout/FloatingNav'
import { Footer } from '../components/layout/Footer'
import { Icon } from '../components/ui/Icon'
import { ProjectList } from '../sections/projects/Projects'

/**
 * Vista dedicada a los proyectos (`/proyectos/`): todos, en el mismo orden
 * que en inicio, para que la página principal no crezca con cada proyecto.
 */
export function ProjectsPage() {
  const { t } = useLanguage()

  return (
    <>
      <FloatingNav page="projects" />

      <main id="contenido">
        <section
          id="inicio"
          className="pb-[var(--section-space)] pt-[calc(var(--nav-height)+clamp(3rem,8vw,6rem))]"
          aria-labelledby="projects-page-title"
        >
          <div className="page-container">
            <a
              className="group/back inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors duration-200 hover:text-highlight"
              href="/"
            >
              <Icon
                name="arrow-left"
                size={16}
                className="transition-transform duration-300 ease-out group-hover/back:-translate-x-1 motion-reduce:transition-none"
              />
              {t.projectsPage.back}
            </a>

            <header className="mb-[clamp(2.5rem,6vw,4.5rem)] mt-[clamp(1.5rem,3vw,2.5rem)] grid items-end gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-5 border-b border-line-strong pb-[clamp(1.5rem,3vw,2.25rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <h1
                id="projects-page-title"
                className="font-body text-[clamp(3rem,1.8rem+6vw,7rem)] font-bold leading-[0.95] tracking-[-0.04em] text-highlight"
              >
                {t.projectsPage.title}
                <span className="ml-3 align-top text-[0.28em] font-semibold tracking-normal text-accent tabular-nums">
                  {projects.length}
                  <span className="sr-only"> {t.projectsPage.count}</span>
                </span>
              </h1>
              <p className="max-w-[34rem] text-lg leading-[1.55] text-muted md:justify-self-end">
                {t.projectsPage.intro}
              </p>
            </header>

            <ProjectList items={projects} />
          </div>
        </section>
      </main>

      <Footer page="projects" />
    </>
  )
}
