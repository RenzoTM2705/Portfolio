# Memory — Portfolio RENZO

## Decisiones cerradas

- Stack: Vite 8 + React 19 + TypeScript + Tailwind v4 (híbrido) + pnpm. Tailwind v4.3.5 + `@tailwindcss/vite` 4.3.5; CSS-first `@theme` en `src/styles/index.css`; CSS solo para máscaras alfa del hero y keyframes; la marquesina de tecnologías usa `requestAnimationFrame` y arrastre. Sustituye a CSS Modules.
- i18n propio con diccionarios tipados y `localStorage` (clave `renzo.locale`).
- Hero con dos capas de texto superpuestas y máscaras CSS derivadas del alfa de la foto.
- La foto y las dos capas de texto comparten centro, proporción y animación de entrada para mantener la máscara alineada.
- Proyectos en datos separados; timeline curva y artwork generativo cuando no hay preview.
- Formulario con backend propio: **Vercel Function** `api/contact.ts` + **Resend** (REST). POST same-origin `/api/contact`; validación cliente/servidor, comprobación de `Origin`, honeypot `contact_hp`, rate limit en memoria (5 envíos por IP cada 10 minutos) y escape de HTML. Secretos solo en Vercel: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`; sin base de datos y sin Formspree. `ok:true` solo si el backend responde `200`.
- Analítica pendiente; formulario pendiente de configurar Resend y probar el envío real en producción.
- Supabase descartado para este caso: añade proyecto, tabla, Edge Function y un proveedor de correo igualmente. Vercel Functions + Resend mantiene un solo despliegue y menos superficie.
- Testing: Vitest (unitarias en `tests/unit`) + Playwright (E2E en `tests/e2e`, escritorio y móvil, API simulada) + CI en GitHub Actions.
- Seguridad: CSP estricta en `vercel.json` con hash del script inline de idioma (en una sola línea); `scripts/check-csp.mjs` hace fallar el build si no coincide. `/api/contact` exige `Origin` y usa Redis de Upstash para el límite si está configurado.
- Documentación de cambios (commits, PR, docs) en español.

## Rediseño 3D (2026-12-26)

Manda sobre lo que diga más abajo este archivo. Detalle en `docs/DISENO-3D.md`.

- Nueva versión de `Portfolio`, sobre su mismo historial; la consola se hizo en `feat/consola`.
- Hero en HTML con la foto actual; sin letras ni personaje 3D.
- Tecnologías: `TechMarquee`, cinta plana; placa, color, nombre y luz solo al señalar, sin espera. Descartado el anillo 3D.
- El código ya no usa Three.js.
- Proyectos: `Gallery` y `Exhibit` sustituyen a la lista editorial en `/proyectos/`; en Inicio, la consola de cartuchos.
- RENZO en Archivo Expanded Black, en plano (sustituye a Zoon Hoot; descartadas las letras 3D y Fredoka).
- Orden: MySound, OBJECT, Sneaker landing, NutritionAgent, The Evolution, Lanza la moneda. FechasVencimiento y CuentasClaras se retiraron el 2026-12-26 por decisión de Renzo: no volver a incluirlos.
- Formulario sin cambios: Vercel Function + Resend.

## Assets entregados

- `public/images/hero/foto-hero.webp`: 1672 × 941, alfa real (76 % transparente). Es el LCP del hero.
- `public/images/hero/blanco-negro.webp`: 572 × 1024, fondo decorativo de «Sobre mí» con opacidad baja y máscara radial.
- `public/fonts/zoon-hoot/Zoon Hoot.woff2`: fuente display; se referencia como `Zoon%20Hoot.woff2`.
- `public/Renzo-Logo-R.webp`: 583×583, WebP con alfa; monograma R. Se usa en el navbar (escritorio, barra móvil y menú móvil) y en el footer, y es la fuente de los favicons (`favicon.ico`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png`).
- La imagen de «Sobre mí» se renderiza con `alt=""` y `aria-hidden` por ser decorativa.
- Miniaturas de proyectos en `src/assets/projects` (`<slug>.webp` 1600×1000 y `<slug>-800.webp`), importadas con `import.meta.glob`: Vite les añade hash, así que al cambiar una imagen cambia su URL y la caché nunca sirve una versión vieja.

## Tipografía

- **Zoon Hoot solo para la palabra `RENZO` del hero** (`--font-display`). Todo lo demás usa Manrope (`--font-body`): titulares de sección, nombres de proyecto, menú (móvil incluido), navegación, cuerpo, correo y formulario.
- Tracking hero `0.02em` (desktop y móvil). Tamaño hero `font-size: min(var(--hero-word-cap, 22rem), calc(100cqi / var(--hero-word-fit, 3.85)))` con `container-type: inline-size`, `line-height: 0.8`, margen interno y `overflow: clip` en el hero; ninguna letra se recorta en ningún ancho/alto y no hay overflow horizontal. Escritorio centrado; móvil (≤760px) texto arriba. Sin meta superior/inferior. Flecha `.scrollIndicator` con `arrowBounce` y navegación a `#sobre-mi`.
- Titulares de sección: token `--text-section` (`clamp(2.2rem, 1.5rem + 3vw, 4.1rem)`), tracking `-0.03em`.

## Secciones tras el hero (diciembre 2026)

- Sin etiquetas sobre los titulares ni numeración («Proyecto 01»); cabecera = línea fina + titular + entradilla opcional.
- «Sobre mí»: bio + lista de datos (`dl`) con separadores, sin cajas ni viñetas brillantes.
- Proyectos: lista editorial (miniatura 16:10 + texto), sin timeline curva ni artwork generativo. Tecnologías en texto plano.
- Miniaturas: `<slug>.webp` 1600×1000 + `<slug>-800.webp`, `srcset`, `width/height` y `aspect-ratio`. Sin captura → hueco punteado «Captura pendiente». Hoy todos los proyectos tienen captura.
- Proyectos añadidos: MySound (Tauri) y Sneaker landing (demo en Vercel).
- Orden de proyectos por importancia, no por fecha: OBJECT, MySound, NutritionAgent y The Evolution en Inicio (2026-12-22); después FechasVencimiento, CuentasClaras y Sneaker landing; Lanza la moneda siempre al final hasta que haya un proyecto mejor que la sustituya.
- Proyectos con `featured: true` (OBJECT y MySound) ocupan el ancho completo; el resto va en rejilla de dos columnas, en el mismo orden. Única animación de entrada: la captura se descubre con `clip-path`; los textos no se animan.
- Vista dedicada `/proyectos/` (segunda entrada de Vite, sin router): lista todos los proyectos. Inicio los muestra en la consola (`src/sections/console`) con el enlace «Ver la galería de proyectos».

- FechasVencimiento va sin enlace de demo: la web publicada es la aplicación real de una tienda y exige iniciar sesión.
- Los CV publicados son los PDF de `public/cv/`; su fuente en Markdown se retiró el 2026-12-25.

## Restricciones vigentes

- No inventar experiencia, clientes, certificaciones, métricas ni enlaces.
- No generar ni alterar la foto personal.
- No publicar correo, CV o datos de proyectos sin confirmación.
- No modificar `Boveda-Obsidian`.
- No hacer commit, push ni deploy sin solicitud explícita.

## Preferencias de colaboración

- Cambios pequeños, explicaciones claras.
- Preguntar antes de decisiones irreversibles o fuera de alcance.
- Documentar decisiones estables.

## Scroll-spy navbar

- `useActiveSection` usa listener `scroll`/`resize` + `requestAnimationFrame`, línea de activación al 40 % del viewport, última sección forzada al fondo; `aria-current="location"`. Verificado Inicio → Sobre mí → Proyectos → Contacto. Sustituye a `IntersectionObserver`.

## Estado actual

- Fases 0–9 implementadas y verificadas.
- Hecho: layout, nav, menú móvil, i18n, hero con foto real, «Sobre mí» con fondo, marquesina, proyectos, contacto, responsive, accesibilidad y QA.
- Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test:run`, `pnpm test:e2e`, `pnpm build` y `pnpm assets:check` en verde.
- Próximo: decidir analítica; configurar Upstash en Vercel.
- Hecho en fase 10: CV conectado, SEO (`canonical`, `og:image`, `sitemap.xml` y `robots.txt` con `%SITE_URL%`), `google-site-verification`, despliegue migrado a **Vercel** (`vercel.json`) y backend de contacto (`api/contact.ts` + Resend). La URL se inyecta con `VITE_SITE_URL` o `VERCEL_PROJECT_PRODUCTION_URL`.
- Bloqueos: analítica. Formulario verificado en producción con Resend. OG ya a 1200×630 (47 KB).
- Git: trabajo en ramas `feat/*` y `fix/*` desde `develop`, con PR hacia `develop`.



