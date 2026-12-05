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

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const explicitUrl = env.VITE_SITE_URL?.trim()
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  const fallbackUrl = vercelUrl ? `https://${vercelUrl}` : 'http://localhost:5173'
  const siteUrl = (explicitUrl || fallbackUrl).replace(/\/+$/, '')

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
  }
})
