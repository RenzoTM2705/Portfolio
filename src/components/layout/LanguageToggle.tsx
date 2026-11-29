import { useLanguage } from '../../i18n/LanguageContext'
import type { Locale } from '../../i18n/types'

const locales: Array<{ id: Locale; label: string }> = [
  { id: 'es', label: 'ES' },
  { id: 'en', label: 'EN' },
]

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-bg/50 p-[0.2rem]"
      role="group"
      aria-label={t.nav.language}
    >
      {locales.map((item) => (
        <button
          key={item.id}
          type="button"
          className="min-h-[1.9rem] min-w-[2.15rem] rounded-full px-[0.45rem] py-[0.35rem] text-[0.66rem] font-[750] leading-none tracking-[0.08em] text-muted transition-colors duration-200 hover:text-text aria-pressed:bg-highlight aria-pressed:text-bg max-xl:min-h-[2.75rem] max-xl:min-w-[2.75rem]"
          aria-pressed={locale === item.id}
          aria-label={item.id === 'es' ? 'Español' : 'English'}
          onClick={() => setLocale(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
