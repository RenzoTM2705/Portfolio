import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CvLink } from '../../components/layout/CvLink'
import { TechMarquee } from './TechMarquee'

export function About() {
  const { locale, t } = useLanguage()
  const hasCv = Boolean(profile.cv[locale])

  const facts = [
    { label: t.about.focusLabel, value: profile.focus[locale].join(' · ') },
    { label: t.about.stackLabel, value: t.about.stackValue },
    { label: t.about.nowLabel, value: profile.now[locale] },
  ]

  return (
    <section
      id="sobre-mi"
      className="section-shell overflow-clip"
      aria-labelledby="about-title"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[url('/images/hero/blanco-negro.webp')] bg-cover bg-[position:center_18%] opacity-[0.14] grayscale contrast-[1.08] lg:hidden"
        aria-hidden="true"
      />

      <div className="page-container">
        <div className="relative z-[1] grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[clamp(2rem,6vw,6rem)]">
          <div className="min-w-0">
            <SectionHeading stacked id="about-title" title={t.about.title} />

            <div className="grid gap-[1.15rem]">
              {profile.bio[locale].map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 70}>
                  <p
                    className={
                      index === 0
                        ? 'max-w-[38rem] text-xl font-medium leading-[1.45] tracking-[-0.01em] text-text'
                        : 'max-w-[38rem] text-base leading-[1.7] text-muted'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140}>
              <dl className="mt-10 max-w-[38rem] border-t border-line">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd className="text-sm leading-[1.6] text-text">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CvLink variant="button" />
                {!hasCv ? (
                  <p className="max-w-[18rem] text-xs leading-[1.5] text-muted">
                    {t.about.cvPending}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 max-lg:hidden lg:sticky lg:top-[calc(var(--nav-height)_+_1.5rem)]" aria-hidden="true">
            <img
              className="h-[min(78vh,46rem)] w-full object-cover object-[position:center_18%] opacity-[0.72] grayscale contrast-[1.08] [mask-image:radial-gradient(ellipse_92%_88%_at_50%_42%,#000_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_92%_88%_at_50%_42%,#000_58%,transparent_100%)]"
              src={profile.aboutPhoto}
              alt=""
              width="572"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="mt-[clamp(3rem,8vw,6rem)]">
          <TechMarquee />
        </div>
      </div>
    </section>
  )
}
