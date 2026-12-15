import { useCallback, useEffect, useMemo, useState } from 'react'
import { en } from './dictionaries/en'
import { es } from './dictionaries/es'
import { LanguageContext } from './LanguageContext'
import type { Locale, LocalizedText } from './types'

const STORAGE_KEY = 'renzo.locale'
const dictionaries = { es, en } as const

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    // localStorage can be unavailable in private contexts.
  }

  return 'es'
}

export type Page = 'home' | 'projects'

function updateDocumentMetadata(locale: Locale, page: Page) {
  const dictionary = dictionaries[locale]
  document.documentElement.lang = locale
  const title = page === 'projects' ? dictionary.meta.projectsTitle : dictionary.meta.title
  const text =
    page === 'projects' ? dictionary.meta.projectsDescription : dictionary.meta.description
  document.title = title

  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (description) description.content = text

  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
  if (ogTitle) ogTitle.content = title

  const ogDescription = document.querySelector<HTMLMetaElement>(
    'meta[property="og:description"]',
  )
  if (ogDescription) ogDescription.content = text
}

type LanguageProviderProps = {
  children: React.ReactNode
  /** Página actual: decide el título y la descripción del documento. */
  page?: Page
}

export function LanguageProvider({ children, page = 'home' }: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Persistence is a progressive enhancement.
    }
  }, [])

  const t = dictionaries[locale]

  const tx = useCallback(
    (text: LocalizedText) => text[locale],
    [locale],
  )

  useEffect(() => {
    updateDocumentMetadata(locale, page)
  }, [locale, page])

  const value = useMemo(
    () => ({ locale, setLocale, t, tx }),
    [locale, setLocale, t, tx],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
