import type { CSSProperties } from 'react'
import type { Project, ProjectVisual } from '../../content/projects'
import { cx } from '../../lib/cx'

type ProjectArtworkProps = {
  project: Project
  index: number
}

const shapeBase =
  'absolute left-1/2 top-1/2 z-[1] aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2'

const ringShape =
  `${shapeBase} rounded-full border border-[rgb(197_239_203_/_42%)] shadow-[0_0_0_1.4rem_rgb(197_239_203_/_3%),0_0_0_2.8rem_rgb(197_239_203_/_2.5%),0_0_0_4.2rem_rgb(197_239_203_/_2%)] ` +
  "before:absolute before:inset-[22%] before:rounded-full before:border before:border-dashed before:border-[rgb(197_239_203_/_45%)] before:content-[''] " +
  "after:absolute after:inset-[43%] after:rounded-full after:bg-highlight after:shadow-[0_0_2rem_rgb(197_239_203_/_35%)] after:content-['']"

const ledgerShape =
  'absolute left-1/2 top-1/2 z-[1] grid h-[44%] w-[58%] -translate-x-1/2 -translate-y-1/2 grid-cols-4 items-end gap-[0.45rem] ' +
  "before:col-span-full before:h-px before:bg-[rgb(197_239_203_/_35%)] before:content-[''] " +
  "after:col-span-full after:h-px after:bg-[rgb(197_239_203_/_35%)] after:content-['']"

const orbitShape =
  `${shapeBase} rotate-[-22deg] scale-y-[0.42] rounded-full border border-[rgb(197_239_203_/_40%)] shadow-[0_0_0_2.4rem_rgb(197_239_203_/_2.5%)] ` +
  "before:absolute before:left-1/2 before:top-1/2 before:aspect-square before:w-[46%] before:rounded-full before:border before:border-[rgb(197_239_203_/_55%)] before:bg-[radial-gradient(circle_at_35%_30%,rgb(197_239_203_/_18%),transparent_52%)] before:content-[''] before:[transform:translate(-50%,-50%)_scaleY(2.35)_rotate(22deg)] " +
  "after:absolute after:left-1/2 after:top-1/2 after:size-[0.45rem] after:rounded-full after:bg-highlight after:shadow-[0_0_1.5rem_rgb(197_239_203_/_45%)] after:content-[''] after:[transform:translate(-50%,-50%)_scaleY(2.35)]"

const leafShape =
  `${shapeBase} w-[34%] rotate-[24deg] rounded-[80%_20%_70%_30%_/_55%_65%_35%_45%] border border-[rgb(197_239_203_/_40%)] bg-[linear-gradient(145deg,rgb(197_239_203_/_16%),transparent_62%)] ` +
  "before:absolute before:inset-[18%] before:rotate-[-18deg] before:rounded-[inherit] before:border before:border-[rgb(197_239_203_/_25%)] before:content-[''] " +
  "after:absolute after:inset-[36%] after:rotate-[-36deg] after:rounded-[inherit] after:border after:border-[rgb(197_239_203_/_25%)] after:content-['']"

const visualClasses: Record<ProjectVisual, string> = {
  rings: ringShape,
  ledger: ledgerShape,
  orbit: orbitShape,
  leaf: leafShape,
}

const ledgerBars: CSSProperties = {
  background: [
    'linear-gradient(to top, rgb(197 239 203 / 36%) 0 52%, transparent 52%) 0 100% / 18% 100% no-repeat',
    'linear-gradient(to top, rgb(169 197 160 / 34%) 0 72%, transparent 72%) 33% 100% / 18% 100% no-repeat',
    'linear-gradient(to top, rgb(197 239 203 / 24%) 0 44%, transparent 44%) 66% 100% / 18% 100% no-repeat',
    'linear-gradient(to top, rgb(169 197 160 / 42%) 0 86%, transparent 86%) 100% 100% / 18% 100% no-repeat',
  ].join(', '),
}

const visualStyles: Partial<Record<ProjectVisual, CSSProperties>> = {
  ledger: ledgerBars,
}

export function ProjectArtwork({ project, index }: ProjectArtworkProps) {
  const initials = project.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={cx(
        'relative isolate h-[clamp(12rem,19vw,16.5rem)] overflow-hidden border-b border-line',
        'bg-[radial-gradient(circle_at_24%_20%,rgb(197_239_203_/_12%),transparent_34%),radial-gradient(circle_at_78%_76%,rgb(169_197_160_/_9%),transparent_38%),#040704]',
        "before:absolute before:inset-0 before:bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] before:bg-[length:2.2rem_2.2rem] before:opacity-40 before:content-[''] before:[mask-image:linear-gradient(120deg,#000,transparent_72%)]",
        "after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_50%,rgb(2_4_2_/_55%))] after:content-['']",
      )}
      aria-hidden="true"
    >
      {project.image ? (
        <img
          className="size-full object-cover [filter:saturate(0.85)_contrast(1.04)]"
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : (
        <>
          <span className="absolute left-[1.15rem] top-4 z-[2] text-[0.65rem] font-bold tracking-[0.16em] text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={visualClasses[project.visual]} style={visualStyles[project.visual]} />
          <span className="absolute bottom-[0.75rem] right-[1.1rem] z-[1] font-body text-[clamp(4.5rem,10vw,7.5rem)] font-extrabold leading-[0.75] tracking-[-0.06em] text-[rgb(198_222_198_/_16%)]">
            {initials}
          </span>
        </>
      )}
    </div>
  )
}
