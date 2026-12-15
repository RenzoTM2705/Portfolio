import type { LocalizedText } from '../i18n/types'

export type ProjectVisual = 'rings' | 'ledger' | 'orbit' | 'leaf'

/**
 * Miniatura real del proyecto. `src` es la versión grande (1600×1000) y
 * `srcSmall` la de 800×500; ambas en WebP y con proporción 16:10.
 */
export type ProjectImage = {
  src: string
  srcSmall: string
  width: number
  height: number
  /** Punto focal para `object-position` cuando el contenedor recorta. */
  position?: string
}

export type Project = {
  slug: string
  name: string
  year: string
  description: LocalizedText
  status?: LocalizedText
  tech: string[]
  repo?: string
  demo?: string
  image?: ProjectImage
  visual: ProjectVisual
}

const thumbnail = (slug: string, position?: string): ProjectImage => ({
  src: `/images/projects/${slug}.webp`,
  srcSmall: `/images/projects/${slug}-800.webp`,
  width: 1600,
  height: 1000,
  position,
})

/**
 * Datos reales tomados de los repositorios locales y de GitHub.
 * Los enlaces de demo solo se muestran si existen.
 * Orden: más reciente primero.
 */
export const projects: Project[] = [
  {
    slug: 'mysound',
    name: 'MySound',
    year: '2026',
    description: {
      es: 'Isla flotante para Windows que muestra y controla lo que suena en Spotify, YouTube Music y YouTube con los controles multimedia del sistema. Visualizador con audio real, temas propios y sin telemetría.',
      en: 'A floating island for Windows that shows and controls what is playing on Spotify, YouTube Music and YouTube through the system media controls. Real-audio visualizer, custom themes and no telemetry.',
    },
    status: { es: 'Versión 0.1.0', en: 'Version 0.1.0' },
    tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/RenzoTM2705/MySound',
    image: thumbnail('mysound'),
    visual: 'orbit',
  },
  {
    slug: 'sneaker-landing',
    name: 'Sneaker landing',
    year: '2026',
    description: {
      es: 'Landing experimental con una zapatilla 3D que se anima con el scroll y se puede arrastrar para verla de cerca.',
      en: 'An experimental landing page with a 3D sneaker that animates on scroll and can be dragged to look at it up close.',
    },
    status: { es: 'Experimento', en: 'Experiment' },
    tech: ['React', 'Three.js', 'React Three Fiber', 'GSAP'],
    repo: 'https://github.com/RenzoTM2705/sneaker-landing',
    demo: 'https://sneaker-landing-smoky.vercel.app/',
    image: thumbnail('sneaker-landing', 'center 40%'),
    visual: 'orbit',
  },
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
    image: thumbnail('fechas-vencimiento', 'left top'),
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
    image: thumbnail('cuentas-claras', 'center top'),
    visual: 'ledger',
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
    image: thumbnail('lanza-la-moneda'),
    visual: 'orbit',
  },
]
