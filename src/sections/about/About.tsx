import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CvLink } from '../../components/layout/CvLink'
import { TechMarquee } from './TechMarquee'

export function About() {
  const { locale, t } = useLanguage()
  const hasCv = Boolean(profile.cv[locale])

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
            <SectionHeading
              stacked
              id="about-title"
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              intro={t.about.lead}
            />

            <Reveal>
              <p className="max-w-[24ch] font-body text-2xl font-semibold leading-[1.12] tracking-[-0.025em] lg:max-w-[22ch]">
                {t.about.statement}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <CvLink variant="button" />
                {!hasCv ? (
                  <p className="max-w-[18rem] text-xs leading-[1.5] text-muted">
                    {t.about.cvPending}
                  </p>
                ) : null}
              </div>
            </Reveal>

            <div className="mt-8 grid gap-[1.15rem]">
              {profile.bio[locale].map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 70}>
                  <p
                    className={
                      index === 0
                        ? 'max-w-[42rem] text-lg leading-[1.6] text-text'
                        : 'max-w-[42rem] text-base leading-[1.7] text-muted'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={220}>
              <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line xs:grid-cols-2">
                <div className="bg-bg-soft p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {t.about.focusLabel}
                  </p>
                  <ul className="mt-[0.55rem] grid gap-[0.35rem]">
                    {profile.focus[locale].map((item) => (
                      <li
                        className="relative pl-4 text-sm text-text before:absolute before:left-0 before:top-[0.65em] before:size-[0.3rem] before:rounded-full before:bg-highlight before:content-['']"
                        key={item}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-bg-soft p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {t.about.stackLabel}
                  </p>
                  <p className="mt-[0.55rem] text-sm leading-[1.55] text-text">
                    {t.about.stackValue}
                  </p>
                </div>

                <div className="bg-bg-soft p-5 xs:col-span-full">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {t.about.nowLabel}
                  </p>
                  <p className="mt-[0.55rem] text-sm leading-[1.55] text-text">
                    {profile.now[locale]}
                  </p>
                </div>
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
