# Arquitectura — Portfolio RENZO

> Documento vivo. Se actualiza cuando cambian stack, integraciones o decisiones estructurales.

## Propósito

Portfolio personal de una sola página, construido con React y TypeScript. Prioriza identidad visual, rendimiento, accesibilidad y contenido bilingüe, con un backend mínimo para el formulario de contacto.

## Stack

| Capa | Elección | Motivo |
|---|---|---|
| Build | Vite 8 | Salida estática, HMR y configuración mínima. |
| UI | React 19 + TypeScript | Estado de idioma, navegación, formulario y timeline. |
| Estilos | Tailwind v4 (híbrido) + `@theme` | Layout/UI en utilidades; CSS solo para máscaras alfa del hero y keyframes; la marquesina se anima con `requestAnimationFrame`. Control total del efecto de silueta, SVG y responsive. |
| Paquete | pnpm 11 | Lockfile único, coherente con el entorno. |
| i18n | Contexto propio + diccionarios tipados | Cambio instantáneo sin dependencia externa. |
| Animación | CSS + `IntersectionObserver` + scroll-spy con `requestAnimationFrame` | Menos JS y mejor rendimiento; scroll-spy determinista. |
| Iconos | `simple-icons` + SVG locales | Logos de tecnologías y controles puntuales. |
| Formulario | Validación propia + Vercel Function + Resend | Backend same-origin; no simula éxito y no expone el correo. |
| Tests | Vitest (unitarias, entorno Node) + Playwright (E2E en escritorio y móvil). | `pnpm test:run`, `pnpm test:e2e`; CI en GitHub Actions. |
| Hosting | Vercel | Estático + Functions en un solo despliegue. |
| Analítica | Pendiente | Fase 10, con consentimiento si aplica. |

## Flujo

```text
content/ + i18n/dictionaries
        ↓
LanguageProvider (locale, t, tx)
        ↓
sections/ (Hero, About, Projects, Contact) · pages/ProjectsPage
        ↓
components/ (Nav, Cards, Form, UI)
        ↓
DOM semántico + utilidades Tailwind + tokens `@theme`
```

## Estructura

```text
src/
├── components/
│   ├── layout/                # FloatingNav, LanguageToggle, Footer
│   ├── ui/                    # Icon, SectionHeading, TechIcon
│   └── forms/                 # Field, ErrorMessage
├── content/                   # profile, projects, technologies
├── hooks/                     # useActiveSection, useInView, useClipboard...
├── i18n/
│   ├── dictionaries/          # es.ts, en.ts
│   ├── LanguageProvider.tsx
│   └── types.ts
├── lib/                       # contact, cx, links (sectionHref)
├── pages/                     # ProjectsPage (vista /proyectos/)
├── sections/                  # hero, about, projects, contact
├── styles/                    # index.css (@theme, reset, @utility), fonts.css
├── App.tsx
├── main.tsx                   # entrada de inicio (index.html)
└── projects-main.tsx          # entrada de proyectos (proyectos/index.html)
```

## Páginas

El sitio tiene dos páginas estáticas, sin router: Vite las construye como entradas separadas (`build.rollupOptions.input` en `vite.config.ts`).

- **Inicio** (`/`, `index.html` → `main.tsx` → `App`): hero, sobre mí, los primeros `HOME_PROJECT_LIMIT` (4) proyectos con el enlace «Ver todos los proyectos» y contacto.
- **Proyectos** (`/proyectos/`, `proyectos/index.html` → `projects-main.tsx` → `ProjectsPage`): todos los proyectos, en el mismo orden que en inicio.
- `FloatingNav` y `Footer` reciben `page`. En la página de proyectos, los enlaces de sección vuelven a inicio (`/#sobre-mi`) y «Proyectos» queda marcado con `aria-current="page"` (`sectionHref` en `lib/links.ts`).
- `LanguageProvider` recibe `page` para poner el título y la descripción de cada página al cambiar de idioma.
- Añadir un proyecto: basta con añadirlo en `content/projects.ts`; aparece en la página de proyectos y, si queda entre los cuatro primeros, también en inicio.

## i18n

- `es.ts` es la fuente de estructura; `en.ts` implementa el mismo tipo.
- `useLanguage()` expone `locale`, `setLocale`, `t` y `tx`.
- Persistencia en `localStorage` con la clave `renzo.locale`; por defecto `es`.
- Un script inline en `index.html` y `proyectos/index.html` (idéntico, mismo hash en la CSP) fija `document.documentElement.lang` antes del primer paint.
- No hay componentes duplicados por idioma. Los textos de proyecto son objetos `{ es, en }`.
- La paridad de claves la garantiza `tsc` mediante el tipo `Dictionary`; el cambio de idioma y su persistencia los cubre una prueba E2E.

## SEO y dominio

- Despliegue: **Vercel** (framework Vite, salida `dist`, configuración en `vercel.json`).
- URL pública: se inyecta en build desde `VITE_SITE_URL`; si no existe, Vercel usa `VERCEL_PROJECT_PRODUCTION_URL`. En local cae a `http://localhost:5173`.
- `index.html`: `canonical`, `og:url`, `og:image` con dimensiones/alt, `twitter:card=summary_large_image`, `google-site-verification` y `robots`. Usa el marcador `%SITE_URL%`, que un plugin de Vite sustituye.
- `proyectos/index.html` tiene su propio `canonical`, `og:url`, título y descripción.
- `public/sitemap.xml` (inicio y `/proyectos/`) y `public/robots.txt` (con `Sitemap:`) usan el mismo marcador; el plugin los reescribe en `dist`.
- Si cambia el dominio, basta con cambiar `VITE_SITE_URL` en Vercel (o el dominio del proyecto).

## Hero y efecto de silueta

La composición usa dos capas de texto superpuestas dentro del mismo `stage`, con la misma tipografía, tamaño, tracking y centrado:

1. La foto (`/images/hero/foto-hero.webp`, WebP con canal alfa real) se centra con su proporción intrínseca.
2. La capa de relleno usa una máscara compuesta: la foto se excluye del relleno (`mask-composite: exclude`), de modo que el relleno solo aparece fuera de la silueta.
3. La capa de contorno usa la foto como máscara directa, de modo que el trazo solo aparece sobre la silueta.
4. Ambas capas y la foto comparten el centro del `stage` y la misma animación de entrada, así que máscara y foto permanecen alineadas.
5. El tamaño de la máscara se deriva de `--portrait-height` y de la proporción intrínseca de la foto, leída en runtime.
6. Si la foto no carga, se usa una silueta orgánica abstracta como fallback; no se simula una persona.
7. Si el navegador no soporta `mask-composite`, se muestra el texto relleno sin el recorte.

El bloque es decorativo (`aria-hidden="true"`); el `h1` real está en un bloque `sr-only`.

## Navegación

- Escritorio: píldora flotante con enlaces, GitHub, CV e idioma.
- Móvil: barra compacta con monograma, sección activa y botón de menú; panel con focus trap, Escape y bloqueo de scroll.
- Scroll nativo con `scroll-behavior: smooth` y `scroll-margin-top`; no se secuestra el scroll.
- Sección activa con scroll-spy determinista: listener `scroll`/`resize` con `requestAnimationFrame`, línea de activación al 40 % del viewport, última sección forzada al final de página, `aria-current="location"`. (Sustituye a la versión con `IntersectionObserver`.)

## Proyectos

- Datos en `src/content/projects.ts`, separados de la presentación.
- `<ol>` semántico; orden explícito, más reciente primero.
- Escritorio: riel SVG curvo central con tarjetas alternadas en dos columnas.
- Móvil: una columna con riel vertical y nodos.
- Previews: si no hay imagen real, se usa artwork generativo decorativo; no se simulan capturas.
- Enlaces de repo/demo solo si existen.

## Formulario y backend

- Campos: nombre, correo y mensaje.
- Validación en blur y submit; errores con `aria-describedby` y `aria-invalid`; foco en el primer error.
- El envío es same-origin: `submitContact()` hace `POST /api/contact` con `{ name, email, message, contact_hp }`. El honeypot `contact_hp` se comprueba también en el cliente.
- `api/contact.ts` es una **Vercel Function**: valida longitudes y correo, comprueba `Origin`, aplica rate limit en memoria (5 envíos por IP cada 10 minutos), descarta el honeypot y envía con **Resend** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
- No hay endpoint de terceros en el cliente ni correo visible. `ok:true` solo con `200`; `429` muestra el aviso de demasiados intentos; el resto muestra un error genérico.
- Sin base de datos: el mensaje no se almacena; el correo es el único destino.
- Detalles de configuración y pruebas en `docs/BACKEND.md`.

## Analítica

- No se carga ningún script de analítica en esta fase.
- En fase 10 se decidirá proveedor según hosting y privacidad. Si usa cookies o datos personales, se añadirá consentimiento y aviso.
- Los eventos de conversión previstos son: copia de correo, envío del formulario y clic en CV.

## Rendimiento

- Fuentes WOFF2 con `font-display: swap`; Zoon Hoot se sirve desde `public/fonts/zoon-hoot/`.
- La foto del hero es el LCP: se carga sin lazy loading y con dimensiones intrínsecas.
- La imagen de «Sobre mí» usa `loading="lazy"` y `decoding="async"`.
- Animaciones limitadas a `transform` y `opacity`.
- Sin router, sin librería de i18n, sin librería de animación, sin librería de formularios.

## Accesibilidad

- HTML semántico y un solo `h1`.
- Foco visible, contraste, labels y `aria-live`. (Sin skip link.)
- `prefers-reduced-motion` desactiva el avance automático de la marquesina, reveals, animaciones del hero y transiciones largas.
- La marquesina de tecnologías se pausa al pasar el puntero o con un botón accesible, se arrastra con puntero/tacto y se desplaza con las flechas cuando tiene el foco.
- La foto del hero tiene alt traducido; la imagen de fondo de «Sobre mí» es decorativa (`alt=""`).

## Decisiones

| Decisión | Motivo |
|---|---|
| Tailwind v4 híbrido | Layout/UI en utilidades Tailwind (`@tailwindcss/vite`, `@theme`, `@utility`); CSS restante solo para máscaras alfa del hero y keyframes; la marquesina se anima con `requestAnimationFrame`. Sustituye a CSS Modules. |
| Sin router | Una sola página con anclas. |
| i18n propio | Dos idiomas, diccionarios pequeños y control total. |
| Sin Framer Motion | CSS, `IntersectionObserver` y scroll-spy con `requestAnimationFrame` cubren la coreografía. |
| SVG con máscaras CSS | Alineación exacta entre foto, relleno y contorno usando el alfa de la foto. |
| Formulario con backend propio | Evita éxito simulado, saca el correo del cliente y elimina el endpoint de terceros. |
| Sin analítica todavía | Requiere decisión de proveedor y privacidad. |



