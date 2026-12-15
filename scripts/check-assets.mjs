import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Cada asset admite varias extensiones; se considera presente si existe una.
const assets = [
  ['Foto del hero', ['public/images/hero/foto-hero.webp']],
  ['Foto About (blanco y negro)', ['public/images/hero/blanco-negro.webp']],
  ['Fuente Zoon Hoot', ['public/fonts/zoon-hoot/Zoon Hoot.woff2']],
  ['CV ES', ['public/cv/TaypicahuanaRenzo_CV.pdf']],
  ['CV EN', ['public/cv/TaypicahuanaRenzo_CV_English.pdf']],
  ['Open Graph', ['public/images/og/og-image.jpg']],
  ['Logo', ['public/Renzo-Logo-R.webp']],
  ['Favicon', ['public/favicon.ico']],
  ['Apple touch icon', ['public/apple-touch-icon.png']],
  ...['mysound', 'sneaker-landing', 'fechas-vencimiento', 'cuentas-claras', 'lanza-la-moneda'].flatMap((slug) => [
    [`Miniatura ${slug}`, [`public/images/projects/${slug}.webp`]],
    [`Miniatura ${slug} (800)`, [`public/images/projects/${slug}-800.webp`]],
  ]),
  ['Miniatura NutricionAgent (opcional, hay fallback)', ['public/images/projects/nutricion-agent.webp']],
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
