# Miniaturas de proyectos

Viven en `src/assets/projects` (no en `public/`) para que Vite les añada un hash al nombre. Al reemplazar una captura cambia su URL, así que no hace falta versionarla a mano y se sirven desde `/assets/` con caché de un año.

Cada proyecto con captura tiene dos archivos WebP 16:10:

- `<slug>.webp` → 1600×1000, calidad ~82 (pantallas grandes y retina).
- `<slug>-800.webp` → 800×500, calidad ~80 (móvil y tarjetas pequeñas).

Presentes: `object`, `the-evolution`, `mysound`, `nutricion-agent`, `sneaker-landing`, `fechas-vencimiento`, `cuentas-claras`, `lanza-la-moneda`.

## Especificaciones

- **Proporción:** 16:10 exacta; el contenedor reserva `aspect-ratio` y `width`/`height` para evitar saltos de layout.
- **Peso:** ≤ 100 KB la versión grande, ≤ 40 KB la pequeña.
- **Contenido:** captura real de la interfaz, sin texto promocional ni título duplicado. Si el contenedor recorta, ajusta `position` en `thumbnail(slug, 'center top')`.

## Regenerar desde una captura

```powershell
magick captura.png -resize 1600x1000^ -gravity center -extent 1600x1000 -strip -quality 82 src/assets/projects/<slug>.webp
magick captura.png -resize 800x500^ -gravity center -extent 800x500 -strip -quality 80 src/assets/projects/<slug>-800.webp
```

Después, conecta la imagen en `src/content/projects.ts` con `image: thumbnail('<slug>')` y ejecuta `pnpm assets:check`.

## Origen de las capturas

- MySound: fotograma del vídeo `docs/media/mysound-presentacion.mp4` del repositorio (panel expandido).
- OBJECT y The Evolution: demos públicas en Vercel a 1600×1000 (2026-12-22); The Evolution, tras saltar la intro.
- Sneaker landing: demo pública en Vercel.
- Lanza la moneda: demo pública (https://lanza-la-moneda.vercel.app) a 1600×1000, tras el rediseño en pixel art. La versión de 800 px se reduce con filtro *point* (reducción exacta a la mitad) para que los píxeles se mantengan nítidos.
- NutricionAgent: captura de la vista «Hoy» de la app de escritorio (v0.2.0) aportada por Renzo, recortada a 16:10 sin la barra lateral.
- FechasVencimiento y CuentasClaras: recorte 16:10 de las previews 2:1 anteriores.
