import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { Icon } from '../../components/ui/Icon'
import { CopyEmail } from './CopyEmail'
import { ContactForm } from './ContactForm'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contacto" className="section-shell overflow-clip" aria-labelledby="contact-title">
      <div
        className="pointer-events-none absolute right-[-12rem] top-[12%] aspect-square w-[32rem] rounded-full border border-line opacity-45"
        aria-hidden="true"
      />

      <div className="page-container relative z-[1]">
        <SectionHeading
          id="contact-title"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          intro={t.contact.intro}
        />

        <div className="grid grid-cols-1 items-start gap-[clamp(2.5rem,7vw,7rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="grid gap-8">
            <CopyEmail />

            <div className="grid gap-3 border-t border-line pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                {t.contact.socialLabel}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <a
                  className="inline-flex w-fit items-center gap-[0.55rem] text-sm font-[650] text-text transition-colors duration-200 hover:text-highlight"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="github" size={16} />
                  {t.nav.github}
                  <Icon name="arrow-up-right" size={14} />
                </a>
                <a
                  className="inline-flex w-fit items-center gap-[0.55rem] text-sm font-[650] text-text transition-colors duration-200 hover:text-highlight"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="linkedin" size={16} />
                  {t.nav.linkedin}
                  <Icon name="arrow-up-right" size={14} />
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
