import { projects } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { PROJECTS_PAGE_PATH } from '../../lib/links'
import { Icon } from '../../components/ui/Icon'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { Gallery } from './Gallery'

/** En inicio se muestran solo los primeros; el resto está en la página de proyectos. */
export const HOME_PROJECT_LIMIT = 4

export function Projects() {
  const { t } = useLanguage()
  const visible = projects.slice(0, HOME_PROJECT_LIMIT)

  return (
    <section id="proyectos" className="section-shell" aria-labelledby="projects-title">
      <div className="page-container">
        <SectionHeading id="projects-title" title={t.projects.title} intro={t.projects.intro} />
      </div>

      <Gallery items={visible} />

      <div className="page-container">
        <div className="mt-[clamp(3rem,6vw,4.5rem)] flex border-t border-line pt-6">
          <a
            className="group/all inline-flex min-h-11 items-center gap-3 text-lg font-semibold text-highlight transition-colors duration-200 hover:text-text"
            href={PROJECTS_PAGE_PATH}
          >
            {t.projects.viewAll}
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