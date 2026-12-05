# UX y dirección visual — RENZO

## Idea

Un portfolio que se sienta como una publicación independiente: oscuro, botánico, preciso y con una tipografía que ocupa el espacio. La interfaz no compite con el contenido; lo encuadra.

## Principios

1. **Contraste editorial:** titulares grandes, cuerpo pequeño y mucho aire.
2. **Orgánico, no decorativo:** curvas, radios asimétricos y líneas finas con función compositiva.
3. **Movimiento contenido:** entrada, reveals y marquesina; nada secuestra el scroll.
4. **Una sola acción por zona:** navegar, ver proyectos o escribir.
5. **Honestidad:** si falta un dato, se muestra un estado claro; no se inventa.

## Paleta

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#020402` | Fondo principal. |
| `--color-text` | `#C6DEC6` | Texto principal. |
| `--color-highlight` | `#C5EFCB` | Acento brillante, foco y relleno del hero. |
| `--color-accent` | `#A9C5A0` | Enlaces, contornos y detalles. |
| `--color-muted` | `#758173` | Texto secundario y metadatos. |

Solo se permiten transparencias y mezclas derivadas de estos colores.

## Tipografía

- **Display:** Zoon Hoot **solo** para la palabra `RENZO` del hero. No se usa en ningún otro lugar.
- **Texto funcional:** Manrope Variable; titulares de sección, nombres de proyecto, menú (móvil incluido), navegación, correo, formulario y cuerpo.
- **Escala fluida:** `clamp()`/`min()` para titulares; cuerpo entre 0.95rem y 1.125rem; titulares de sección `--text-section`.
- **Detalle:** hero tracking `0.02em`, tamaño acotado por ancho real (`100cqi`), sin recorte de letras ni overflow horizontal.

## Sistema de estilos

- **Tailwind v4 híbrido:** layout/UI con utilidades Tailwind; `@theme` define colores, fuentes, escala, radios y `--animate-*`; `@utility` para `page-container`, `section-shell`, `eyebrow`. No hay `tailwind.config.js`.
- CSS restante: `src/styles/index.css` (base + `@theme` + `@utility`), `src/styles/fonts.css`, `src/sections/hero/Hero.module.css` **solo** máscaras alfa del hero + keyframes. No hay CSS Modules.

## Layout

- Contenedor máximo 1280px con márgenes laterales fluidos.
- Grid de 12 columnas en escritorio; una columna en móvil.
- Secciones con `scroll-margin-top` para la nav flotante.
- Líneas de 1px y separadores sutiles; sin sombras pesadas.

## Componentes

- **Nav:** píldora flotante con blur y borde; estado activo con punto y color.
- **Botones:** rectángulo con radio orgánico, borde de 1px y hover con relleno.
- **Tarjetas:** superficie casi negra, borde, radio asimétrico y artwork generativo.
- **Formulario:** inputs con fondo transparente, borde inferior y foco visible.
- **Marquesina:** dos copias del mismo contenido, avance continuo con `requestAnimationFrame`, pausa accesible, arrastre con puntero/tacto y flechas con foco.

## Movimiento

| Uso | Duración | Easing |
|---|---|---|
| Hover/foco | 200ms | ease-out |
| Reveals | 700ms | ease-out |
| Entrada del hero | 1100ms | cubic-bezier(.22,1,.36,1) |
| Marquesina | 60 px/s | lineal |
| Flecha hero | 2000ms | cubic-bezier(.4,0,.2,1) |

`prefers-reduced-motion: reduce` desactiva el avance de la marquesina, los reveals y los desplazamientos; la lista se muestra completa y sin arrastre.

## Responsive

- **320–390:** una columna, nav compacta, hero con tipografía ajustada, timeline vertical.
- **768:** dos columnas solo donde aporte; formulario a ancho completo.
- **1024+:** nav flotante, hero a pantalla completa, timeline alternado.
- **1440+:** más aire, no más densidad.

## Accesibilidad

- Foco visible de 2px con offset.
- Contraste mínimo AA.
- Labels visibles y errores asociados.
- `aria-live` para copia de correo y estado del formulario.
- Reduced motion.

## Lo que se evita

- Glassmorphism excesivo.
- Gradientes multicolor.
- Iconos de relleno sin significado.
- Animaciones de scroll con pin o scrub.
- Claims, métricas o clientes inventados.

