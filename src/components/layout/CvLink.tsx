import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { buttonClass } from '../ui/buttonClasses'

type CvLinkProps = {
  variant?: 'nav' | 'button'
  className?: string
  onClick?: () => void
}

export function CvLink({ variant = 'nav', className, onClick }: CvLinkProps) {
  const { locale, t } = useLanguage()
  const cvUrl = profile.cv[locale]
  const label = variant === 'nav' ? t.nav.cv : cvUrl ? t.about.cv : t.about.cvRequest
  const classes = cx(variant === 'button' && buttonClass({ variant: 'ghost' }), className)

  if (cvUrl) {
    return (
      <a className={classes} href={cvUrl} download title={t.about.cv} onClick={onClick}>
        {label}
      </a>
    )
  }

  return (
    <a
      className={classes}
      href="#contacto"
      title={t.about.cvPending}
      aria-label={`${label}. ${t.about.cvPending}`}
      onClick={onClick}
    >
      {label}
    </a>
  )
}
