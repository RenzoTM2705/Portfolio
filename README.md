# Portfolio RENZO

Portfolio personal de una página, bilingüe (ES/EN), con identidad editorial oscura y un hero tipográfico con efecto de silueta.


## Despliegue

El sitio se despliega en **Vercel** como proyecto Vite (build `pnpm build`, salida `dist`). `vercel.json` fija los headers y la caché de assets.

Variables de entorno en Vercel (Production, Preview y Development):

- `VITE_CONTACT_ENDPOINT`: endpoint de Formspree. Sin ella, el formulario no envía.
- `VITE_SITE_URL`: opcional; URL pública sin barra final si usas un dominio propio. Si no se define, se usa `VERCEL_PROJECT_PRODUCTION_URL`.

## Documentación

- [brief.md](./brief.md)
- [architecture.md](./architecture.md)
- [task.md](./task.md)
- [docs/UX.md](./docs/UX.md)
- [docs/ASSETS.md](./docs/ASSETS.md)
- [QUALITY_CHECKLIST.md](./QUALITY_CHECKLIST.md)
