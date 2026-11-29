import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  id?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  stacked?: boolean
}

export function SectionHeading({ id, eyebrow, title, intro, stacked = false }: SectionHeadingProps) {
  return (
    <header
      className={cx(
        'mb-[clamp(2.5rem,6vw,4.5rem)] grid',
        stacked
          ? 'grid-cols-1 items-start gap-[1.1rem]'
          : 'items-end gap-[clamp(1.5rem,4vw,4rem)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]',
      )}
    >
      <Reveal className={stacked ? '' : 'col-span-full'}>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={70}>
        <h2
          id={id}
          className={cx(
            'font-body text-section font-bold tracking-[-0.03em]',
            stacked ? 'max-w-[18ch]' : 'max-w-[14ch] max-md:max-w-[12ch]',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={140}>
          <p className={cx('text-lg leading-[1.6] text-muted', stacked ? 'max-w-[40rem]' : 'max-w-[38rem]')}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </header>
  )
}
