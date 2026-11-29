export type TechId =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'html5'
  | 'css'
  | 'vite'
  | 'tailwind'
  | 'supabase'
  | 'three'
  | 'framer'
  | 'python'
  | 'git'
  | 'github'
  | 'vitest'
  | 'testing-library'
  | 'ollama'
  | 'spring'
  | 'vercel'
  | 'pnpm'
  | 'node'

export type Technology = {
  id: TechId
  name: string
}

export const technologies: Technology[] = [
  { id: 'react', name: 'React' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'html5', name: 'HTML5' },
  { id: 'css', name: 'CSS' },
  { id: 'vite', name: 'Vite' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'supabase', name: 'Supabase' },
  { id: 'three', name: 'Three.js' },
  { id: 'framer', name: 'Framer Motion' },
  { id: 'python', name: 'Python' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
  { id: 'vitest', name: 'Vitest' },
  { id: 'testing-library', name: 'Testing Library' },
  { id: 'ollama', name: 'Ollama' },
  { id: 'spring', name: 'Spring Boot' },
  { id: 'vercel', name: 'Vercel' },
  { id: 'pnpm', name: 'pnpm' },
  { id: 'node', name: 'Node.js' },
]
