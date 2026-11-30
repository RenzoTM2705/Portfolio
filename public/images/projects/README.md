# Previews de proyectos

Coloca aquí las previews reales:

- `fechas-vencimiento.webp` (o `.png`)
- `cuentas-claras.webp` (o `.png`)
- `lanza-la-moneda.webp` (o `.png`)
- `nutricion-agent.webp` (o `.png`)

## Especificaciones recomendadas

- **Proporción:** 2:1 (la tarjeta de escritorio mide ~512×264 px).
- **Tamaño:** 2400×1200 px (ideal) o 2000×1000 px. Mínimo aceptable: 1600×800 px.
- **Formato:** WebP calidad 80–85, sRGB. AVIF opcional; PNG solo si necesitas pérdida cero.
- **Peso:** ≤ 250–300 KB por imagen.
- **Zona segura:** el contenido importante dentro del **60 % central de ancho y 50 % central de alto**. La tarjeta usa `object-cover` y recorta distinto en móvil (lados) y tablet (arriba/abajo).
- **Estilo:** mismas cuatro capturas con el mismo encuadre y sin texto duplicado del título.

## Conectar la imagen

Además de guardar el archivo, añade la ruta en `src/content/projects.ts`:

```ts
image: '/images/projects/fechas-vencimiento.webp',
```

Si existe, sustituye el artwork generativo; si no, se mantiene el fallback decorativo.
