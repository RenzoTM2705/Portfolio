import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const SEO_FILES = ['sitemap.xml', 'robots.txt'] as const

/**
 * Sustituye `%SITE_URL%` en el HTML, el sitemap y robots.
 * Fuente: `VITE_SITE_URL` o, en Vercel, `VERCEL_PROJECT_PRODUCTION_URL`.
 */
function siteUrlPlugin(siteUrl: string): Plugin {
  const render = (content: string) => content.replaceAll('%SITE_URL%', siteUrl)

  return {
    name: 'renzo:site-url',
    transformIndexHtml: (html) => render(html),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0]
        const file = SEO_FILES.find((name) => pathname === `/${name}`)
        if (!file) return next()

        const fullPath = resolve(process.cwd(), 'public', file)
        if (!existsSync(fullPath)) return next()

        res.setHeader(
          'Content-Type',
          file.endsWith('.xml') ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8',
        )
        res.end(render(readFileSync(fullPath, 'utf8')))
      })
    },
    closeBundle() {
      for (const file of SEO_FILES) {
        const fullPath = resolve(process.cwd(), 'dist', file)
        if (!existsSync(fullPath)) continue
        writeFileSync(fullPath, render(readFileSync(fullPath, 'utf8')))
      }
    },
  }
}

/**
 * Devuelve una URL absoluta sin barra final. Acepta valores sin protocolo
 * (p. ej. `renzo.vercel.app`, como da `VERCEL_PROJECT_PRODUCTION_URL` o como
 * suele escribirse `VITE_SITE_URL` en Vercel) y les añade `https://`;
 * `localhost` conserva `http://`.
 */
export function normalizeSiteUrl(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, '')
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  const scheme = /^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(trimmed) ? 'http' : 'https'
  return `${scheme}://${trimmed}`
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const explicitUrl = env.VITE_SITE_URL?.trim()
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  const siteUrl = normalizeSiteUrl(explicitUrl || vercelUrl || 'http://localhost:5173')

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
    build: {
      rollupOptions: {
        // Dos páginas estáticas: inicio y la vista dedicada a proyectos.
        input: {
          main: resolve(process.cwd(), 'index.html'),
          proyectos: resolve(process.cwd(), 'proyectos/index.html'),
        },
      },
    },
  }
})
