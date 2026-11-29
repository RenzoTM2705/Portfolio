import type { SimpleIcon } from 'simple-icons'
import {
  siCss,
  siFramer,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siOllama,
  siPnpm,
  siPython,
  siReact,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siTestinglibrary,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
} from 'simple-icons'
import type { TechId } from '../../content/technologies'

const icons: Record<TechId, SimpleIcon> = {
  react: siReact,
  typescript: siTypescript,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  vite: siVite,
  tailwind: siTailwindcss,
  supabase: siSupabase,
  three: siThreedotjs,
  framer: siFramer,
  python: siPython,
  git: siGit,
  github: siGithub,
  vitest: siVitest,
  'testing-library': siTestinglibrary,
  ollama: siOllama,
  spring: siSpringboot,
  vercel: siVercel,
  pnpm: siPnpm,
  node: siNodedotjs,
}

type TechIconProps = {
  id: TechId
  label?: string
  size?: number
  className?: string
}

export function TechIcon({ id, label, size = 22, className }: TechIconProps) {
  const icon = icons[id]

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
