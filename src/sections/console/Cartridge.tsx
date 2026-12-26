import type { CSSProperties } from 'react'
import type { Project } from '../../content/projects'
import styles from './Console.module.css'

/** Cartucho con la captura del proyecto en la etiqueta. */
export function Cartridge({ project }: { project: Project }) {
  return (
    <span className={styles.cartridge} style={{ '--own': project.color } as CSSProperties}>
      <span className={styles.label}>
        {project.image ? (
          <img src={project.image.srcSmall} width="800" height="500" alt="" loading="lazy" decoding="async" />
        ) : null}
        <span className={styles.labelName}>{project.name}</span>
      </span>
    </span>
  )
}
