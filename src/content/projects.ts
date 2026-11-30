import type { LocalizedText } from '../i18n/types'

export type ProjectVisual = 'rings' | 'ledger' | 'orbit' | 'leaf'

export type Project = {
  slug: string
  name: string
  year: string
  description: LocalizedText
  status?: LocalizedText
  tech: string[]
  repo?: string
  demo?: string
  image?: string
  visual: ProjectVisual
}

/**
 * Datos reales tomados de los repositorios locales.
 * Los enlaces de demo solo se muestran si existen.
 * Orden: más reciente primero.
 */
export const projects: Project[] = [
  {
    slug: 'fechas-vencimiento',
    name: 'FechasVencimiento',
    year: '2026',
    description: {
      es: 'Aplicación para registrar y vigilar fechas de vencimiento de productos, con lotes independientes, vistas de tabla y tarjetas, y exportación a CSV y Excel.',
      en: 'An app to track product expiry dates, with independent batches, table and card views, and CSV/Excel export.',
    },
    status: { es: 'Proyecto personal', en: 'Personal project' },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vitest'],
    repo: 'https://github.com/RenzoTM2705/FechasVencimiento',
    image: '/images/projects/fechas-vencimiento.webp',
    visual: 'rings',
  },
  {
    slug: 'cuentas-claras',
    name: 'CuentasClaras',
    year: '2026',
    description: {
      es: 'Herramienta visual para cargar, combinar y analizar reportes Excel de cuentas por pagar, con resúmenes separados en PEN y USD y sesiones efímeras en memoria.',
      en: 'A visual tool to load, merge and analyze Excel accounts-payable reports, with separate PEN and USD summaries and ephemeral in-memory sessions.',
    },
    status: { es: 'En desarrollo', en: 'In progress' },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot'],
    repo: 'https://github.com/RenzoTM2705/CuentasClaras',
    image: '/images/projects/cuentas-claras.webp',
    visual: 'ledger',
  },
  {
    slug: 'lanza-la-moneda',
    name: 'Lanza la moneda',
    year: '2026',
    description: {
      es: 'Experiencia web interactiva para lanzar una moneda 3D, con selección de diseños, modo retos, historial y persistencia local.',
      en: 'An interactive web experience to flip a 3D coin, with design selection, challenge mode, history and local persistence.',
    },
    status: { es: 'Proyecto personal', en: 'Personal project' },
    tech: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Framer Motion'],
    repo: 'https://github.com/RenzoTM2705/lanza-la-moneda',
    visual: 'orbit',
  },
  {
    slug: 'nutricion-agent',
    name: 'NutricionAgent',
    year: '2026',
    description: {
      es: 'Asistente nutricional local con IA vía Ollama, memoria en Markdown y cálculos deterministas en Python. Los datos del usuario permanecen en su máquina.',
      en: 'A local nutrition assistant powered by AI via Ollama, Markdown memory and deterministic Python calculations. User data stays on the machine.',
    },
    status: { es: 'En desarrollo', en: 'In progress' },
    tech: ['Python', 'Ollama', 'Markdown', 'Pytest'],
    repo: 'https://github.com/RenzoTM2705/NutricionAgent',
    visual: 'leaf',
  },
]
