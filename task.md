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
- [x] Configurar tooling. (Tests eliminados por simplicidad.)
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
- [x] Marquesina de tecnologías con pausa, touch y control por teclado.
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
- [x] Aviso honesto si no hay endpoint.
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

- [x] **Formulario (fase 10a):** proveedor **Formspree**; endpoint por entorno en `VITE_CONTACT_ENDPOINT` (`.env` no commiteado / Vercel, no en repo); `submitContact` POST JSON `{name,email,message}` + `_subject`/`_gotcha`, `Accept`/`Content-Type: application/json`, honeypot `company`, `not-configured` sin endpoint, `error` en non-ok/`ok:false`/fallo de red, `ok` solo si el servidor acepta; validación + foco; bloqueo mientras procesa; nunca éxito falso. Prueba real intentada: 403 por reCAPTCHA (ver línea siguiente).
- [ ] **Formulario:** prueba real local con `VITE_CONTACT_ENDPOINT`: validación, foco y error honesto OK; el POST AJAX devuelve **403** porque Formspree tiene reCAPTCHA activo. Falta desactivar reCAPTCHA (o añadir `X-Formspree-Key`), configurar el endpoint en Vercel y repetir éxito/error.
- [ ] **Analítica:** decidir proveedor, hosting y consentimiento; implementar eventos.
- [ ] **Recordatorio:** no publicar con el formulario en estado “no configurado”.
- [ ] **Recordatorio:** no publicar analítica sin revisar privacidad.
- [x] **Dominio y SEO:** URL inyectada desde `VITE_SITE_URL` o `VERCEL_PROJECT_PRODUCTION_URL`; `canonical`, `og:url`, `og:image` (+ dimensiones y alt), `twitter:card=summary_large_image`, `sitemap.xml` y `robots.txt` con `%SITE_URL%`, y `google-site-verification` en `index.html`.
- [x] **Despliegue:** migrado de Cloudflare Pages a **Vercel**; `vercel.json` con headers y caché; `VITE_SITE_URL` y `VITE_CONTACT_ENDPOINT` documentadas en `.env.example`.
- [ ] **Vercel:** crear el proyecto, definir las variables y verificar dominio, canonical y formulario en producción.
- [x] **CV (fase 10):** `public/cv/TaypicahuanaRenzo_CV.pdf` (ES) + `public/cv/TaypicahuanaRenzo_CV_English.pdf` (EN); referencia en `profile.cv.es/en` → `/cv/...`, `CvLink` `download`, `pnpm assets:check` actualizado; `not-configured` ya no aplica a CV.
- [ ] Previews reales: 2/4 añadidas (FechasVencimiento y CuentasClaras, 2400×1200 WebP); faltan Lanza la moneda y NutricionAgent.
- [ ] QA manual final (viewport, teclado, formulario, clipboard).
- [ ] Build de producción y QA final.

## Bloqueos actuales

- CV PDF: añadidos; verificar contenido final antes de publicar.
- Previews de proyectos: faltan Lanza la moneda y NutricionAgent.
- Proveedor de analítica.
- Formspree: reCAPTCHA activo bloquea AJAX (403); desactivarlo o usar custom key.
- Envío real del formulario contra Formspree en producción.
- OG: la imagen actual mide 1737×750 (~680 KB); ideal 1200×630 y <300 KB.







