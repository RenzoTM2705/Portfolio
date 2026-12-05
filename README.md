# Portfolio RENZO

Portfolio personal de una página, bilingüe (ES/EN), con identidad editorial oscura y un hero tipográfico con efecto de silueta.


## Despliegue

El sitio se despliega en **Vercel** como proyecto Vite (build `pnpm build`, salida `dist`). `vercel.json` fija los headers y la caché de assets.

El formulario usa una **Vercel Function** (`api/contact.ts`) que envía el mensaje con **Resend**. No hay endpoint de formularios de terceros ni `VITE_CONTACT_ENDPOINT`.

Variables de entorno en Vercel (Production, Preview y Development):

- `RESEND_API_KEY`: API key de Resend (solo servidor).
- `CONTACT_TO_EMAIL`: correo que recibe los mensajes (solo servidor).
- `CONTACT_FROM_EMAIL`: remitente verificado; por defecto `Portfolio RENZO <onboarding@resend.dev>` (solo servidor).
- `CONTACT_ALLOWED_ORIGINS`: opcional, orígenes extra separados por coma (solo servidor).
- `VITE_SITE_URL`: opcional; URL pública sin barra final si usas un dominio propio. Si no se define, se usa `VERCEL_PROJECT_PRODUCTION_URL`.

Los detalles de configuración están en [docs/BACKEND.md](./docs/BACKEND.md).

## Desarrollo local

`pnpm dev` levanta solo el frontend; `/api/contact` no existe en ese servidor. Para probar el formulario de punta a punta usa `vercel dev` con las variables definidas en tu entorno. El resto del sitio funciona con `pnpm dev`.

## Documentación

- [brief.md](./brief.md)
- [architecture.md](./architecture.md)
- [task.md](./task.md)
- [docs/UX.md](./docs/UX.md)
- [docs/ASSETS.md](./docs/ASSETS.md)
- [docs/BACKEND.md](./docs/BACKEND.md)
- [QUALITY_CHECKLIST.md](./QUALITY_CHECKLIST.md)
