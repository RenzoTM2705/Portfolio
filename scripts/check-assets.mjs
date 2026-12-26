import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Cada asset admite varias extensiones; se considera presente si existe una.
const assets = [
  ['Foto del hero', ['public/images/hero/foto-hero.webp']],
  ['Foto About (blanco y negro)', ['public/images/hero/blanco-negro.webp']],
  ['Fuente Archivo (RENZO)', ['public/fonts/archivo/archivo-renzo-900.woff2']],
  ['Fuente Jersey (consola)', ['public/fonts/jersey/jersey-10.woff2']],
  ['Retrato de la consola', ['src/assets/retrato-consola.png']],
  ['CV ES', ['public/cv/TaypicahuanaRenzo_CV.pdf']],
  ['CV EN', ['public/cv/TaypicahuanaRenzo_CV_English.pdf']],
  ['Open Graph', ['public/images/og/og-image.jpg']],
  ['Logo', ['public/Renzo-Logo-R.webp']],
  ['Favicon', ['public/favicon.ico']],
  ['Apple touch icon', ['public/apple-touch-icon.png']],
  ...['object', 'the-evolution', 'mysound', 'nutricion-agent', 'sneaker-landing', 'lanza-la-moneda'].flatMap((slug) => [
    [`Miniatura ${slug}`, [`src/assets/projects/${slug}.webp`]],
    [`Miniatura ${slug} (800)`, [`src/assets/projects/${slug}-800.webp`]],
  ]),
]

let missing = 0

for (const [label, candidates] of assets) {
  const found = candidates.find((path) => existsSync(resolve(process.cwd(), path)))
  console.log(`${found ? 'OK  ' : 'FALTA'} ${label}: ${found ?? candidates.join(' | ')}`)
  if (!found) missing += 1
}

if (missing > 0) {
  console.log(`\n${missing} asset(s) pendientes. El sitio usa fallbacks honestos donde aplica.`)
} else {
  console.log('\nTodos los assets están presentes.')
}
