import { profile } from '../../content/profile'
import { useClipboard } from '../../hooks/useClipboard'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { buttonClass } from '../../components/ui/buttonClasses'
import { Icon } from '../../components/ui/Icon'

export function CopyEmail() {
  const { t } = useLanguage()
  const { status, copy } = useClipboard()

  if (!profile.email) {
    return (
      <p className="text-sm text-muted">
        {t.contact.emailLabel}: {t.common.pending}
      </p>
    )
  }

  const feedback =
    status === 'copied'
      ? t.contact.copied
      : status === 'error'
        ? t.contact.copyError
        : ''

  return (
    <div className="grid justify-items-start gap-3">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
        {t.contact.emailLabel}
      </p>

      <button
        type="button"
        className={cx(buttonClass({ variant: 'ghost' }), 'shrink-0')}
        onClick={() => copy(profile.email)}
      >
        <Icon name={status === 'copied' ? 'check' : 'copy'} size={15} />
        {status === 'copied' ? t.contact.copied : t.contact.copy}
      </button>

      <p
        className={cx(
          'min-h-5 text-xs font-[650]',
          status === 'error' ? 'text-text' : 'text-accent',
        )}
        role="status"
        aria-live="polite"
      >
        {feedback}
      </p>


    </div>
  )
}
