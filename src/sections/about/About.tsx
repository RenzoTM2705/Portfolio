import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CvLink } from '../../components/layout/CvLink'
import { TechMarquee } from './TechMarquee'

const portraitMask =
  '[mask-image:radial-gradient(ellipse_92%_88%_at_50%_42%,#000_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_92%_88%_at_50%_42%,#000_58%,transparent_100%)]'

export function About() {
  const { locale, t } = useLanguage()
  const hasCv = Boolean(profile.cv[locale])
  const [lead, ...rest] = profile.bio[locale]

  const facts = [
    { label: t.about.focusLabel, value: profile.focus[locale].join(' · ') },
    { label: t.about.stackLabel, value: t.about.stackValue },
    { label: t.about.nowLabel, value: profile.now[locale] },
  ]

  return (
    <section id="sobre-mi" className="section-shell" aria-labelledby="about-title">
      {/* En vistas reducidas el retrato es fondo: tenue para que el texto mande. */}
      <img
        className="pointer-events-none absolute right-0 top-[calc(var(--section-space)*0.6)] h-[min(48rem,125vw)] w-[min(100%,36rem)] object-cover object-[position:center_18%] opacity-35 grayscale [mask-image:linear-gradient(#000_55%,transparent)] lg:hidden"
        src={profile.aboutPhoto}
        alt=""
        aria-hidden="true"
        width="572"
        height="1024"
        loading="lazy"
        decoding="async"
      />

      <div className="page-container relative">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[clamp(2rem,6vw,6rem)]">
          <div className="min-w-0">
            <SectionHeading stacked id="about-title" title={t.about.title} />

            <p className="max-w-[34ch] text-xl font-medium leading-[1.4] tracking-[-0.012em] text-highlight">
              {lead}
            </p>

            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[60ch] text-base leading-[1.7] text-muted">
                {paragraph}
              </p>
            ))}

            <dl className="mt-10 max-w-[38rem] border-t border-line">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-accent">{fact.label}</dt>
                  <dd className="text-sm leading-[1.6] text-text">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CvLink variant="button" />
              {!hasCv ? (
                <p className="max-w-[18rem] text-xs leading-[1.5] text-muted">{t.about.cvPending}</p>
              ) : null}
            </div>
          </div>

          <div
            className="min-w-0 max-lg:hidden lg:sticky lg:top-[calc(var(--nav-height)_+_1.5rem)]"
            aria-hidden="true"
          >
            <img
              className={`h-[min(78vh,46rem)] w-full object-cover object-[position:center_18%] opacity-[0.72] grayscale contrast-[1.08] ${portraitMask}`}
              src={profile.aboutPhoto}
              alt=""
              width="572"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>


        <div className="mt-[clamp(3rem,7vw,5rem)]">
          <TechMarquee />
        </div>
      </div>
    </section>
  )
}
