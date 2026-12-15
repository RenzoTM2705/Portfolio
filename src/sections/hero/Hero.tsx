import { useEffect, useState } from 'react'
import { profile } from '../../content/profile'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLanguage()
  const [photo, setPhoto] = useState<{ ready: boolean; ratio: string | null }>({
    ready: false,
    ratio: null,
  })

  useEffect(() => {
    let active = true
    const image = new Image()

    image.onload = () => {
      if (!active) return
      setPhoto({
        ready: true,
        ratio: `${image.naturalWidth} / ${image.naturalHeight}`,
      })
    }
    image.onerror = () => {
      if (active) setPhoto({ ready: false, ratio: null })
    }
    image.src = profile.heroPhoto

    return () => {
      active = false
      image.onload = null
      image.onerror = null
    }
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-svh overflow-clip"
      aria-labelledby="hero-title"
    >
      <div className="page-container flex min-h-svh flex-col pb-2 pt-[calc(var(--nav-height)_+_0.75rem)] max-md:pb-1 max-md:pt-[calc(var(--nav-height)_+_0.5rem)]">
        <div className={cx(styles.stage, photo.ready && styles.hasPhoto)}>
          <div className={styles.halo} aria-hidden="true" />

          <div
            className={styles.portrait}
            style={photo.ratio ? { aspectRatio: photo.ratio } : undefined}
          >
            {photo.ready ? (
              <img
                className={styles.portraitImage}
                src={profile.heroPhoto}
                alt={t.hero.photoAlt}
                width="1672"
                height="941"
                fetchPriority="high"
                decoding="async"
              />
            ) : (
              <div className={styles.fallbackArt} aria-hidden="true" />
            )}
          </div>

          <div className={styles.word} aria-hidden="true">
            <span className={styles.wordOutline}>RENZO</span>
            <span className={styles.wordFill}>RENZO</span>
          </div>
        </div>

        <button
          type="button"
          className={styles.scrollIndicator}
          aria-label={t.hero.scroll}
          onClick={() => {
            const target = document.getElementById('sobre-mi')
            target?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 8 12 12l4-4" />
          </svg>
        </button>

        <h1 id="hero-title" className="sr-only">
          {profile.name} — {t.hero.role}
        </h1>
      </div>
    </section>
  )
}
