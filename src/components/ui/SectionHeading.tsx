import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

type SectionHeadingProps = {
  id?: string
  title: ReactNode
  intro?: ReactNode
  stacked?: boolean
}

/**
 * Cabecera de sección: una línea fina, el titular y, si hay, una entradilla.
 * Sin etiquetas sobre el título ni numeración. Sin animación de entrada: el
 * único momento animado de la página es la aparición de las miniaturas.
 */
export function SectionHeading({ id, title, intro, stacked = false }: SectionHeadingProps) {
  return (
    <header
      className={cx(
        'mb-[clamp(2rem,4.5vw,3.25rem)] grid border-t border-line-strong pt-[clamp(1.25rem,2.5vw,1.75rem)]',
        stacked
          ? 'grid-cols-1 items-start gap-4'
          : 'items-end gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]',
      )}
    >
      <h2 id={id} className="max-w-[16ch] font-body text-section font-bold tracking-[-0.03em] text-highlight">
        {title}
      </h2>
      {intro ? (
        <p className="max-w-[34rem] text-lg leading-[1.55] text-muted md:justify-self-end">{intro}</p>
      ) : null}
    </header>
  )
}
