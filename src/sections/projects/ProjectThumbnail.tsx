import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import { ProjectArtwork } from './ProjectArtwork'

type ProjectThumbnailProps = {
  project: Project
  index: number
  className?: string
}

/**
 * Miniatura 16:10 con tamaño intrínseco reservado (sin saltos de layout),
 * `srcset` 800/1600 y carga diferida. Sin captura usa el artwork decorativo.
 */
export function ProjectThumbnail({ project, index, className }: ProjectThumbnailProps) {
  const { t } = useLanguage()
  const { image } = project

  return (
    <div
      className={cx(
        'relative aspect-[16/10] overflow-hidden bg-[#040704]',
        className,
      )}
    >
      {image ? (
        <img
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          style={image.position ? { objectPosition: image.position } : undefined}
          src={image.src}
          srcSet={`${image.srcSmall} 800w, ${image.src} 1600w`}
          sizes="(min-width: 64rem) 36rem, (min-width: 47.5rem) 50vw, 100vw"
          width={image.width}
          height={image.height}
          alt={`${t.projects.screenshot} ${project.name}`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <ProjectArtwork project={project} index={index} />
      )}
    </div>
  )
}
