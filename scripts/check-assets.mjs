import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const assets = [
  ['Foto del hero', 'public/images/hero/foto-hero.webp'],
  ['Foto About (blanco y negro)', 'public/images/hero/blanco-negro.webp'],
  ['Fuente Zoon Hoot', 'public/fonts/zoon-hoot/Zoon Hoot.woff2'],
  ['CV ES', 'public/cv/TaypicahuanaRenzo_CV.pdf'],
  ['CV EN', 'public/cv/TaypicahuanaRenzo_CV_English.pdf'],
  ['Open Graph', 'public/images/og/og-image.png'],
  ['Preview FechasVencimiento', 'public/images/projects/fechas-vencimiento.png'],
  ['Preview CuentasClaras', 'public/images/projects/cuentas-claras.png'],
  ['Preview Lanza la moneda', 'public/images/projects/lanza-la-moneda.png'],
  ['Preview NutricionAgent', 'public/images/projects/nutricion-agent.png'],
]

let missing = 0

for (const [label, path] of assets) {
  const found = existsSync(resolve(process.cwd(), path))
  console.log(`${found ? 'OK  ' : 'FALTA'} ${label}: ${path}`)
  if (!found) missing += 1
}

if (missing > 0) {
  console.log(`\n${missing} asset(s) pendientes. El sitio usa fallbacks honestos donde aplica.`)
} else {
  console.log('\nTodos los assets están presentes.')
}
