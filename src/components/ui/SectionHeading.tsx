import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  id?: string
  title: ReactNode
  intro?: ReactNode
  stacked?: boolean
}

/**
 * Cabecera de sección: una línea fina, el titular y, si hay, una entradilla.
 * Sin etiquetas sobre el título ni numeración.
 */
export function SectionHeading({ id, title, intro, stacked = false }: SectionHeadingProps) {
  return (
    <header
      className={cx(
        'mb-[clamp(2.25rem,5vw,3.75rem)] grid border-t border-line-strong pt-[clamp(1.25rem,2.5vw,1.75rem)]',
        stacked
          ? 'grid-cols-1 items-start gap-4'
          : 'items-end gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]',
      )}
    >
      <Reveal>
        <h2
          id={id}
          className="max-w-[16ch] font-body text-section font-bold tracking-[-0.03em]"
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={80}>
          <p className="max-w-[34rem] text-lg leading-[1.55] text-muted md:justify-self-end">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </header>
  )
}
