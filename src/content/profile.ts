import type { LocalizedText } from '../i18n/types'

export const profile = {
  name: 'Renzo',
  displayName: 'RENZO',
  /**
   * Correo tomado de la configuración local de Git.
   * Confírmalo antes de publicar el portfolio.
   */
  email: 'renzotaypicahuana27@gmail.com',
  github: 'https://github.com/RenzoTM2705',
  linkedin: 'https://www.linkedin.com/in/renzo-taypicahuana/',
  cv: {
    es: '/cv/TaypicahuanaRenzo_CV.pdf',
    en: '/cv/TaypicahuanaRenzo_CV_English.pdf',
  },
  heroPhoto: '/images/hero/foto-hero.webp',
  aboutPhoto: '/images/hero/blanco-negro.webp',
  bio: {
    es: [
      'Soy Renzo, desarrollador frontend. Me interesa construir productos donde la estructura, el contenido y el detalle visual trabajen en la misma dirección.',
      'Trabajo con una idea simple: una interfaz debe ser fácil de entender, agradable de usar y honesta con lo que ofrece.',
    ],
    en: [
      "I'm Renzo, a frontend developer. I care about building products where structure, content and visual detail move in the same direction.",
      'I work with a simple idea: an interface should be easy to understand, pleasant to use and honest about what it offers.',
    ],
  } satisfies Record<'es' | 'en', string[]>,
  focus: {
    es: ['Interfaces claras y accesibles', 'Sistemas de diseño y componentes', 'Detalle visual y movimiento contenido'],
    en: ['Clear, accessible interfaces', 'Design systems and components', 'Visual detail and restrained motion'],
  } satisfies Record<'es' | 'en', string[]>,
  now: {
    es: 'Construyendo proyectos propios y afinando este portfolio. Abierto a conversaciones sobre producto y frontend.',
    en: 'Building personal projects and refining this portfolio. Open to conversations about product and frontend.',
  } satisfies LocalizedText,
} as const
