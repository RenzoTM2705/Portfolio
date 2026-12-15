# Task — Portfolio RENZO

> Estado de ejecución por fases. Marcar solo lo verificado.

## Fase 0 — Auditoría y decisiones

- [x] Auditar la bóveda `Boveda-Obsidian`.
- [x] Revisar stacks de referencia del entorno.
- [x] Confirmar stack, carpeta, documentación y tooling.
- [x] Crear documentación inicial.
- [x] Recibir foto del hero, imagen de «Sobre mí» y fuente Zoon Hoot.
- [ ] Confirmación final de correo, GitHub, CV y datos de proyectos.

## Fase 1 — Scaffold y tooling

- [x] Crear proyecto Vite + React + TypeScript en `E:\Proyectos\Portfolio`.
- [x] Instalar dependencias aprobadas.
- [x] Migración a **Tailwind v4 híbrido** (aprobada): Tailwind v4.3.5 + `@tailwindcss/vite` 4.3.5; `src/styles/index.css` con `@import "tailwindcss"`, `@theme`, `@utility`, base; layout/UI en utilidades; máscaras alfa + keyframes del hero en `src/sections/hero/Hero.module.css` y `@keyframes marquee`/`panelIn` + `@utility` en `src/styles/index.css`; demás CSS Modules retirados.
- [x] Configurar tooling. Pruebas: Vitest + Playwright + CI.
- [x] Configurar scripts `typecheck`, `lint`, `build`, `assets:check`.
- [x] Verificar `pnpm build`, `pnpm lint`, `pnpm typecheck`.

## Fase 2 — Layout y navegación

- [x] Nav flotante de escritorio.
- [x] Menú móvil con focus trap, Escape y bloqueo de scroll.
- [x] Sección activa con scroll-spy determinista (`requestAnimationFrame`, línea 40 %, última sección al fondo). Sustituye `IntersectionObserver`.
- [x] Footer.
- [x] Verificar teclado y sin overflow. (Sin skip link.)

## Fase 3 — i18n

- [x] Provider, diccionarios ES/EN y persistencia.
- [x] Script inline para `lang` inicial.
- [x] Metadatos traducidos.
- [x] Cambio de idioma y persistencia verificados manualmente.

## Fase 4 — Hero

- [x] Composición con foto WebP transparente y proporción real.
- [x] Máscaras de silueta y contorno alineadas con la foto.
- [x] Fallback sin foto y sin máscaras.
- [x] Entrada y scroll indicator.
- [x] Verificar 320–1920 px y reduced motion.
- [x] Texto hero sin recorte de letras en toda dimensión (móvil/tablet/laptop/desktop): tamaño acotado por `100cqi`, `letter-spacing: 0.02em`, `overflow-clip`, margen interno; escritorio centrado, móvil (≤760px) arriba; sin meta superior/inferior; flecha `arrowBounce`.

## Fase 5 — Sobre mí

- [x] Bio editorial y fondo en blanco y negro con opacidad baja.
- [x] Marquesina de tecnologías con pausa, arrastre (ratón/tacto), flechas con foco y respeto a movimiento reducido.
- [x] Botón CV con estado honesto.
- [x] Verificar reduced motion.

## Fase 6 — Proyectos

- [x] Timeline curva y tarjetas alternadas.
- [x] Datos bilingües separados.
- [x] Artwork generativo si no hay preview.
- [x] Enlaces reales y responsive.

## Fase 7 — Contacto

- [x] Copiar correo con Clipboard API y fallback.
- [x] Formulario con labels, validación y estados.
- [x] Manejo de error honesto si el backend falla o limita los intentos.
- [x] Validación y clipboard verificados manualmente.

## Fase 8 — Responsive

- [x] 320, 375, 390, 768, 1024, 1440 y 1920 px.
- [x] Sin overflow horizontal.
- [x] Objetivos táctiles principales ≥44 px en móvil.

## Fase 9 — Performance y accesibilidad

- [x] Imágenes y fuentes optimizadas (WebP, WOFF2, dimensiones intrínsecas).
- [x] Lazy loading en imágenes no LCP.
- [x] Contraste, foco, alt y labels.
- [x] Reduced motion.
- [x] Revisión de consola sin errores.

## Fase 10 — Lanzamiento (bloqueantes de publicación)

- [x] **Formulario (fase 10b):** backend propio con **Vercel Function** `api/contact.ts` + **Resend**; POST same-origin `/api/contact`; validación cliente/servidor, comprobación de `Origin`, honeypot `contact_hp`, rate limit 5/10 min por IP y escape de HTML; `ok:true` solo con `200`; `429` → aviso de demasiados intentos; sin Formspree ni `VITE_CONTACT_ENDPOINT`; correo nunca visible.
- [x] **Backend de contacto:** pruebas manuales de la función: válido, correo inválido, honeypot, método, origen, rate limit y variables ausentes.
- [x] **Formulario:** variables de Resend configuradas en Vercel y envío real verificado en producción.
- [ ] **Analítica:** decidir proveedor, hosting y consentimiento; implementar eventos.
- [ ] **Recordatorio:** no publicar sin las variables de Resend configuradas en Vercel.
- [ ] **Recordatorio:** no publicar analítica sin revisar privacidad.
- [x] **Dominio y SEO:** URL inyectada desde `VITE_SITE_URL` o `VERCEL_PROJECT_PRODUCTION_URL`; `canonical`, `og:url`, `og:image` (+ dimensiones y alt), `twitter:card=summary_large_image`, `sitemap.xml` y `robots.txt` con `%SITE_URL%`, y `google-site-verification` en `index.html`.
- [x] **Despliegue:** migrado de Cloudflare Pages a **Vercel**; `vercel.json` con headers y caché; `VITE_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` documentadas en `.env.example`.
- [ ] **Vercel:** crear el proyecto, definir las variables y verificar dominio, canonical y formulario en producción.
- [x] **CV (fase 10):** `public/cv/TaypicahuanaRenzo_CV.pdf` (ES) + `public/cv/TaypicahuanaRenzo_CV_English.pdf` (EN); referencia en `profile.cv.es/en` → `/cv/...`, `CvLink` `download`, `pnpm assets:check` actualizado; el formulario ya no usa el estado `not-configured`.
- [x] Miniaturas reales 16:10 (1600/800 WebP): MySound, Sneaker landing, FechasVencimiento, CuentasClaras y Lanza la moneda. Falta NutricionAgent (hueco «Captura pendiente»).
- [x] Correcciones de QA: `Origin` obligatorio, límite global con Upstash (opcional), CSP, caché de imágenes, preload del hero, OG 1200×630, pruebas y CI.
- [ ] Configurar Upstash (Vercel Marketplace) para el límite global del formulario.
- [ ] QA manual final (viewport, teclado, formulario, clipboard).
- [ ] Build de producción y QA final.

## Bloqueos actuales

- CV PDF: añadidos; verificar contenido final antes de publicar.
- Previews de proyectos: faltan Lanza la moneda y NutricionAgent.
- Proveedor de analítica.
- Resend: crear la API key y configurar `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` en Vercel.
- Envío real del formulario contra el backend en producción.
- Captura de NutricionAgent.







