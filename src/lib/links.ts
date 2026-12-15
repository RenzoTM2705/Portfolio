import type { Page } from '../i18n/LanguageProvider'

export const PROJECTS_PAGE_PATH = '/proyectos/'

/**
 * Enlace a una sección de la página de inicio. Desde inicio es un ancla
 * (`#sobre-mi`); desde otra página vuelve a inicio (`/#sobre-mi`).
 * En la página de proyectos, «Proyectos» apunta a la propia página.
 */
export function sectionHref(page: Page, id: string): string {
  if (page === 'home') return `#${id}`
  if (id === 'proyectos') return PROJECTS_PAGE_PATH
  return `/#${id}`
}
