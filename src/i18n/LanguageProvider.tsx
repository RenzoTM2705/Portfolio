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

function updateDocumentMetadata(locale: Locale) {
  const dictionary = dictionaries[locale]
  document.documentElement.lang = locale
  document.title = dictionary.meta.title

  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (description) description.content = dictionary.meta.description

  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
  if (ogTitle) ogTitle.content = dictionary.meta.title

  const ogDescription = document.querySelector<HTMLMetaElement>(
    'meta[property="og:description"]',
  )
  if (ogDescription) ogDescription.content = dictionary.meta.description
}

type LanguageProviderProps = {
  children: React.ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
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
    updateDocumentMetadata(locale)
  }, [locale])

  const value = useMemo(
    () => ({ locale, setLocale, t, tx }),
    [locale, setLocale, t, tx],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
