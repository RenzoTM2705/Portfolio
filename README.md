# Portfolio RENZO

Portfolio personal de una página, bilingüe (ES/EN), con identidad oscura y dos escenas 3D: carrusel circular de tecnologías y galería de proyectos.


## Despliegue

El sitio se despliega en **Vercel** como proyecto Vite (build `pnpm build`, salida `dist`). `vercel.json` fija los headers de seguridad (incluida una Content-Security-Policy estricta), la caché de assets e imágenes. El build comprueba con `scripts/check-csp.mjs` que la CSP cubre el script inline de idioma.

El formulario usa una **Vercel Function** (`api/contact.ts`) que envía el mensaje con **Resend**. No hay endpoint de formularios de terceros ni `VITE_CONTACT_ENDPOINT`.

Variables de entorno en Vercel (Production, Preview y Development):

- `RESEND_API_KEY`: API key de Resend (solo servidor).
- `CONTACT_TO_EMAIL`: correo que recibe los mensajes (solo servidor).
- `CONTACT_FROM_EMAIL`: remitente verificado; por defecto `Portfolio RENZO <onboarding@resend.dev>` (solo servidor).
- `CONTACT_ALLOWED_ORIGINS`: opcional, orígenes extra separados por coma (solo servidor).
- `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`: opcionales pero recomendadas; hacen global el límite de envíos (solo servidor).
- `VITE_SITE_URL`: opcional; URL pública sin barra final si usas un dominio propio. Si no se define, se usa `VERCEL_PROJECT_PRODUCTION_URL`.

Los detalles de configuración están en [docs/BACKEND.md](./docs/BACKEND.md).

## Desarrollo local

`pnpm dev` levanta solo el frontend; `/api/contact` no existe en ese servidor. Para probar el formulario de punta a punta usa `vercel dev` con las variables definidas en tu entorno. El resto del sitio funciona con `pnpm dev`.

## Pruebas

- `pnpm test:run`: pruebas unitarias con Vitest (formulario y `api/contact.ts`).
- `pnpm test:e2e`: pruebas E2E con Playwright en escritorio y móvil; levantan `vite` en el puerto 4173 y simulan `/api/contact`, así que no envían correos. La primera vez, instala Chromium con `pnpm exec playwright install chromium`.
- GitHub Actions (`.github/workflows/ci.yml`) ejecuta lint, tipos, pruebas, build y E2E en cada PR.

## Documentación

- [brief.md](./brief.md)
- [architecture.md](./architecture.md)
- [task.md](./task.md)
- [docs/DISENO-3D.md](./docs/DISENO-3D.md)
- [docs/UX.md](./docs/UX.md)
- [docs/ASSETS.md](./docs/ASSETS.md)
- [docs/BACKEND.md](./docs/BACKEND.md)
- [QUALITY_CHECKLIST.md](./QUALITY_CHECKLIST.md)
