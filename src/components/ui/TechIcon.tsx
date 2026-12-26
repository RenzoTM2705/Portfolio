import { techIcons } from '../../content/techIcons'
import type { TechId } from '../../content/technologies'

type TechIconProps = {
  id: TechId
  label?: string
  size?: number
  className?: string
}

export function TechIcon({ id, label, size = 22, className }: TechIconProps) {
  const icon = techIcons[id]

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  )
}
