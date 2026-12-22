import type { LocalizedText } from '../i18n/types'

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
  /** Proyecto principal: se muestra a ancho completo al inicio de la lista. */
  featured?: boolean
}

/**
 * Vite procesa las miniaturas y les pone un hash en el nombre
 * (`/assets/<slug>-<hash>.webp`): al reemplazar una imagen cambia su URL, así
 * que el navegador nunca muestra una versión antigua guardada en caché.
 */
const images = import.meta.glob<string>('../assets/projects/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const thumbnail = (slug: string, position?: string): ProjectImage => {
  const src = images[`../assets/projects/${slug}.webp`]
  const srcSmall = images[`../assets/projects/${slug}-800.webp`]
  if (!src || !srcSmall) {
    throw new Error(`Falta la miniatura de «${slug}» en src/assets/projects.`)
  }
  return { src, srcSmall, width: 1600, height: 1000, position }
}

/**
 * Datos reales tomados de los repositorios locales y de GitHub.
 * Los enlaces de demo solo se muestran si existen.
 * Orden: por importancia, no por fecha. Primero los proyectos principales
 * (OBJECT, MySound, NutritionAgent y The Evolution), después las aplicaciones y los
 * experimentos. Lanza la moneda va al final hasta que haya uno mejor.
 */
export const projects: Project[] = [
  {
    slug: 'object',
    name: 'OBJECT',
    year: '2026',
    description: {
      es: 'Configurador 3D de producto: una zapatilla que se personaliza pieza a pieza, con material, color y accesorios en tiempo real. Importa y exporta modelos GLB, guarda los diseños en la nube y los comparte por enlace.',
      en: 'A 3D product configurator: a sneaker customized part by part, with material, color and accessories in real time. It imports and exports GLB models, saves designs to the cloud and shares them by link.',
    },
    status: { es: 'Publicado', en: 'Live' },
    tech: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Supabase', 'Tailwind CSS'],
    repo: 'https://github.com/RenzoTM2705/object',
    demo: 'https://object-3d.vercel.app/',
    image: thumbnail('object'),
    featured: true,
  },
  {
    slug: 'mysound',
    name: 'MySound',
    year: '2026',
    description: {
      es: 'Isla flotante para Windows que muestra y controla lo que suena en Spotify, YouTube Music y YouTube con los controles multimedia del sistema. Visualizador con audio real, temas propios y sin telemetría.',
      en: 'A floating island for Windows that shows and controls what is playing on Spotify, YouTube Music and YouTube through the system media controls. Real-audio visualizer, custom themes and no telemetry.',
    },
    status: { es: 'Versión 0.2.0', en: 'Version 0.2.0' },
    tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/RenzoTM2705/MySound',
    image: thumbnail('mysound'),
    featured: true,
  },
  {
    slug: 'nutricion-agent',
    name: 'NutritionAgent',
    year: '2026',
    description: {
      es: 'Asistente nutricional de escritorio con IA local (Ollama) o una API compatible con OpenAI. Registra comidas, calcula macros, TDEE y balance energético en Python, no en el modelo, y guarda la memoria en Markdown en la propia máquina. Busca valores nutricionales en USDA y Open Food Facts.',
      en: 'A desktop nutrition assistant with local AI (Ollama) or an OpenAI-compatible API. It logs meals and computes macros, TDEE and energy balance in Python rather than in the model, keeping its Markdown memory on the machine. Nutrition values come from USDA and Open Food Facts.',
    },
    status: { es: 'Versión 0.3.0', en: 'Version 0.3.0' },
    tech: ['Python', 'React', 'Tailwind CSS', 'pywebview', 'Ollama'],
    repo: 'https://github.com/RenzoTM2705/NutritionAgent',
    image: thumbnail('nutricion-agent', 'center top'),
  },
  {
    slug: 'the-evolution',
    name: 'The Evolution',
    year: '2026',
    description: {
      es: 'Landing editorial y bilingüe sobre la historia de la tecnología: una intro audiovisual y seis capítulos animados con el scroll, desde los primeros instrumentos de cálculo hasta la inteligencia artificial.',
      en: 'A bilingual editorial landing page on the history of technology: an audiovisual intro and six scroll-animated chapters, from the first calculating instruments to artificial intelligence.',
    },
    status: { es: 'Publicado', en: 'Live' },
    tech: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    repo: 'https://github.com/RenzoTM2705/the-evolution-landing',
    demo: 'https://the-evolution-landing.vercel.app/',
    image: thumbnail('the-evolution'),
  },
  {
    slug: 'fechas-vencimiento',
    name: 'FechasVencimiento',
    year: '2026',
    description: {
      es: 'Aplicación para registrar y vigilar fechas de vencimiento de productos, con lotes independientes, vistas de tabla y tarjetas, y exportación a CSV y Excel.',
      en: 'An app to track product expiry dates, with independent batches, table and card views, and CSV/Excel export.',
    },
    status: { es: 'Terminado', en: 'Completed' },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vitest'],
    repo: 'https://github.com/RenzoTM2705/FechasVencimiento',
    image: thumbnail('fechas-vencimiento', 'left top'),
  },
  {
    slug: 'cuentas-claras',
    name: 'CuentasClaras',
    year: '2026',
    description: {
      es: 'Herramienta visual para cargar, combinar y analizar reportes Excel de cuentas por pagar, con resúmenes separados en PEN y USD y sesiones efímeras en memoria.',
      en: 'A visual tool to load, merge and analyze Excel accounts-payable reports, with separate PEN and USD summaries and ephemeral in-memory sessions.',
    },
    status: { es: 'Terminado', en: 'Completed' },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot'],
    repo: 'https://github.com/RenzoTM2705/CuentasClaras',
    demo: 'https://cuentas-claras-teal.vercel.app/',
    image: thumbnail('cuentas-claras', 'center top'),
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
  },
  {
    slug: 'lanza-la-moneda',
    name: 'Lanza la moneda',
    year: '2026',
    description: {
      es: 'Lanzador de moneda 3D en pixel art: la moneda cae sobre una manta tejida (aguayo) renderizada a baja resolución. El resultado se decide antes de la animación y la moneda siempre aterriza mostrándolo. Incluye tres diseños de moneda, modo retos, historial y persistencia local.',
      en: 'A pixel-art 3D coin flipper: the coin lands on a woven Andean blanket (aguayo) rendered at low resolution. The result is decided before the animation and the coin always lands showing it. Includes three coin designs, challenge mode, history and local persistence.',
    },
    status: { es: 'Proyecto personal', en: 'Personal project' },
    tech: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS'],
    repo: 'https://github.com/RenzoTM2705/lanza-la-moneda',
    demo: 'https://lanza-la-moneda.vercel.app/',
    image: thumbnail('lanza-la-moneda'),
  },
]
