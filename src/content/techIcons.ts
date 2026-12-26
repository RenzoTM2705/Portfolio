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
import type { TechId } from './technologies'

/** Logotipos oficiales (Simple Icons): trazado de 24 × 24 y color de marca. */
export const techIcons: Record<TechId, SimpleIcon> = {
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

/** Color de marca; los logotipos negros se iluminan en blanco para verse sobre el fondo oscuro. */
export function techColor(id: TechId): string {
  const { hex } = techIcons[id]
  const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16))
  return r * 0.3 + g * 0.59 + b * 0.11 < 40 ? '#f2f7f2' : `#${hex}`
}
