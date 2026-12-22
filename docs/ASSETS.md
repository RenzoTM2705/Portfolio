# Assets — qué colocar y dónde

## Logo y favicon

- **Fuente:** `public/Renzo-Logo-R.webp` (583×583, WebP con canal alfa).
- **Uso:** logo del navbar (escritorio, barra móvil y menú móvil) y del footer, y base de los iconos del sitio.
- **Favicons generados:** `favicon.ico`, `favicon-32x32.png`, `favicon-192x192.png` y `apple-touch-icon.png`.
- **Fondo:** los favicons llevan fondo oscuro `#020402` con esquinas redondeadas para que la R blanca se vea en cualquier pestaña.

## Foto del hero

- **Ruta:** `public/images/hero/foto-hero.webp`
- **Formato:** WebP con transparencia real (canal alfa).
- **Recomendación:** retrato de cuerpo o medio cuerpo, fondo transparente, buena separación del contorno.
- **Importante:** no se genera, no se recorta el rostro y no se altera el cuerpo.
- **Fallback:** si el archivo no existe, el hero usa una silueta orgánica abstracta. No se simula una persona.

## Imagen de «Sobre mí»

- **Ruta:** `public/images/hero/blanco-negro.webp`
- **Uso:** fondo decorativo de la sección «Sobre mí», en blanco y negro y con opacidad baja.
- **Accesibilidad:** se renderiza con `alt=""` y `aria-hidden`, porque no aporta información.

## Fuente Zoon Hoot

- **Ruta actual:** `public/fonts/zoon-hoot/Zoon Hoot.woff2`
- **Referencia CSS:** `/fonts/zoon-hoot/Zoon%20Hoot.woff2`
- **Original:** conserva también el `.ttf`/`.otf` en `src/assets/fonts/zoon-hoot/` si lo tienes.
- **Licencia:** confirma que permite uso web y distribución del WOFF2.
- Si el archivo no existe, el display usa Manrope como fallback.

## CV

- **Rutas:** `public/cv/renzo-cv-es.pdf` y `public/cv/renzo-cv-en.pdf`
- Si solo hay un PDF, usa el mismo archivo para ambos idiomas y actualiza `src/content/profile.ts`.
- Mientras no exista, el botón “CV” lleva a contacto con un texto honesto.

## Previews de proyectos

- **Ruta:** `src/assets/projects/<slug>.webp` y `<slug>-800.webp` (Vite les añade un hash en el build).
- **Slugs con captura:** `object`, `the-evolution`, `mysound`, `nutricion-agent`, `sneaker-landing`, `fechas-vencimiento`, `cuentas-claras`, `lanza-la-moneda`. Detalles en `src/assets/projects/README.md`.
- Si un proyecto no tiene captura, se muestra un hueco punteado con «Captura pendiente»; no se simula una captura.

## Open Graph

- **Ruta:** `public/images/og/og-image.jpg`
- **Tamaño:** 1200 × 630 px, JPEG progresivo, 47 KB.
- Recorte del hero con el nombre completo dentro de la zona segura.

## Correo y GitHub

- Se leen de `src/content/profile.ts`.
- Valores actuales tomados de tu configuración local de Git y de los remotos de tus repositorios.
- Confírmalos antes de publicar.
