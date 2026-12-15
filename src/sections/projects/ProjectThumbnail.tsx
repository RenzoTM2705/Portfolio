import type { Project } from '../../content/projects'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'

type ProjectThumbnailProps = {
  project: Project
  className?: string
  /** Atributo `sizes` según el ancho que ocupa la miniatura en el layout. */
  sizes: string
}

/**
 * Miniatura 16:10 con tamaño intrínseco reservado (sin saltos de layout),
 * `srcset` 800/1600 y carga diferida. Sin captura muestra un hueco punteado
 * que lo dice, en lugar de un dibujo que aparente ser el producto.
 */
export function ProjectThumbnail({ project, className, sizes }: ProjectThumbnailProps) {
  const { t } = useLanguage()
  const { image } = project

  if (!image) {
    return (
      <div
        className={cx(
          'grid aspect-[16/10] place-items-center !border-dashed bg-bg-soft p-6 text-center',
          className,
        )}
      >
        <p className="grid gap-1">
          <span className="font-body text-xl font-bold tracking-[-0.02em] text-text">
            {project.name}
          </span>
          <span className="text-sm text-muted">{t.projects.previewPending}</span>
        </p>
      </div>
    )
  }

  return (
    <div className={cx('relative aspect-[16/10] overflow-hidden bg-bg-soft', className)}>
      <img
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        style={image.position ? { objectPosition: image.position } : undefined}
        src={image.src}
        srcSet={`${image.srcSmall} 800w, ${image.src} 1600w`}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={`${t.projects.screenshot} ${project.name}`}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}
