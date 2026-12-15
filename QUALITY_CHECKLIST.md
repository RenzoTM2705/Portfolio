# Quality Checklist — Portfolio RENZO

> Marcar solo lo probado. Los ítems no aplicables se marcan N/A con motivo.
> Última revisión: 5 dic 2026 — Chromium, 320/375/390/768/1024/1440/1920 px.

## Funcionalidad

- [x] La página carga sin errores de consola.
- [x] Navegación por anclas funciona con teclado y puntero.
- [x] Sección activa correcta en escritorio y móvil. (scroll-spy `requestAnimationFrame`, 40 % viewport, última sección al fondo.)
- [x] Selector ES/EN cambia todo el texto sin recargar.
- [x] Idioma persiste tras recargar.
- [x] Copiar correo funciona con Clipboard API y fallback.
- [x] Formulario valida, enfoca el primer error y bloquea el envío mientras procesa.
- [x] Si el backend falla, el formulario muestra error honesto y nunca éxito falso.
- [x] CV descarga si existe; si no, ofrece contacto.
- [ ] Enlaces de proyectos solo apuntan a destinos reales. **Pendiente de confirmación del usuario.**
- [x] No hay contenido de prueba ni lorem ipsum visible.

## Diseño y responsive

- [x] Estilos con **Tailwind v4 híbrido** (`@tailwindcss/vite`, `@theme`, `@utility`); CSS restante solo máscaras alfa del hero y keyframes; marquesina con `requestAnimationFrame`; sin CSS Modules.
- [x] Coherencia con la dirección editorial/orgánica.
- [x] 320, 375, 390, 768, 1024, 1440 y 1920 px revisados.
- [x] Sin overflow horizontal.
- [x] Hero legible y alineado en todos los tamaños; ninguna letra se recorta (texto hero `min(cap, 100cqi/3.85)`, `0.02em`, `overflow-clip`, sin meta superior/inferior; escritorio centrado, móvil arriba).
- [x] Timeline alternado en escritorio y una columna en móvil.
- [x] Imágenes con proporción correcta y lazy loading cuando corresponda.
- [x] Favicon y metadatos de marca correctos.

## Accesibilidad

- [x] Navegación completa con teclado y foco visible.
- [x] HTML semántico y jerarquía de encabezados. (Sin skip link.)
- [x] Inputs con labels y errores accesibles.
- [x] Contraste suficiente (objetivo WCAG 2.2 AA).
- [x] Imágenes informativas con alt; decorativas con alt vacío.
- [x] No se depende solo del color.
- [x] `prefers-reduced-motion` respetado.
- [x] Marquesina de tecnologías: pausa con botón, arrastre con puntero/tacto y flechas con foco; sin avance automático con movimiento reducido.
- [x] Menú móvil con focus trap, Escape y restauración de foco.

## SEO y compartir

- [x] Title y meta description únicos y veraces.
- [x] Open Graph con imagen (`/images/og/og-image.jpg`, 1200×630, 47 KB), `og:url` y `twitter:summary_large_image`.
- [x] Canonical y sitemap con URL inyectada en build (`%SITE_URL%`).
- [x] `robots.txt` correcto y con `Sitemap`.
- [x] Verificación de Google Search Console (`google-site-verification`).
- [x] H1 único.
- [x] Enlaces internos coherentes.

## Seguridad y privacidad

- [x] Sin secretos en repositorio ni bundle.
- [x] Sin claves privadas en el cliente.
- [x] Formulario con honeypot y validación.
- [x] HTTPS en Vercel; headers de seguridad y caché en `vercel.json`.
- [ ] Analítica solo con proveedor y consentimiento aprobados. **Fase 10.**
- [x] Dependencias revisadas (`pnpm audit --prod`: sin vulnerabilidades conocidas).

## Backend

- [x] Backend en Vercel Functions (`api/contact.ts`); sin base de datos ni autenticación.
- [x] Secretos (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) solo en variables de entorno del servidor.
- [x] `Origin`, honeypot, rate limit y límites de longitud comprobados.
- [x] HTML del correo escapado; sin logs de datos personales.

## Lanzamiento

- [x] Formulario conectado y probado en producción con Resend.
- [ ] Analítica aprobada y probada. **Fase 10.**
- [x] Correo, GitHub y CV confirmados. **Previews: 2/4 (faltan Lanza la moneda y NutricionAgent).**
- [x] Build de producción correcta.
- [x] Pruebas automáticas: `pnpm test:run` (Vitest) y `pnpm test:e2e` (Playwright), también en CI.
- [ ] QA manual final en producción (CSP, formulario con Redis, caché).
- [x] Dominio, TLS, canonical y sitemap configurados.
- [ ] Revisión final de contenido en ES y EN. **Pendiente de confirmaciones.**


