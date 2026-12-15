import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * Comprueba que cada <script> inline de las páginas de dist tiene su hash en la
 * Content-Security-Policy de vercel.json. Si alguien cambia el script inline
 * de idioma sin actualizar la CSP, el build falla en vez de romper producción.
 */
const pages = ['dist/index.html', 'dist/proyectos/index.html']
const html = pages.map((page) => readFileSync(resolve(process.cwd(), page), 'utf8')).join('\n')
const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'))

const csp = vercel.headers
  .flatMap((rule) => rule.headers)
  .find((header) => header.key === 'Content-Security-Policy')?.value

if (!csp) {
  console.error('check-csp: vercel.json no define Content-Security-Policy.')
  process.exit(1)
}

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1])
  .filter((content) => content.trim().length > 0)

let missing = 0

for (const content of inlineScripts) {
  const hash = `'sha256-${createHash('sha256').update(content, 'utf8').digest('base64')}'`
  if (!csp.includes(hash)) {
    console.error(`check-csp: falta ${hash} en script-src de vercel.json.`)
    missing += 1
  }
}

if (missing > 0) process.exit(1)
console.log(`check-csp: ${inlineScripts.length} script(s) inline de ${pages.length} páginas cubiertos por la CSP.`)
