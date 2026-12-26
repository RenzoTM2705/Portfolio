# Diseño 3D

Rediseño en repositorio propio, pensado para sustituir al portfolio anterior. Conserva contenido, idiomas, estructura y formulario.

## Paleta y qué transmite

| Color | Uso | Contraste sobre `#020402` | Intención |
|---|---|---|---|
| `#020402` negro verdoso | Fondo | — | Sala a oscuras: la luz decide qué se mira. |
| `#C5EFCB` menta | Titulares | 16.2:1 | El verde se asocia a calma y equilibrio; claro y poco saturado resulta sereno. |
| `#C6DEC6` / `#A9C5A0` | Texto / apoyo | 14.4:1 / 11.0:1 | Misma familia: continuidad con la marca. |
| `#8B988A` | Texto secundario | 6.8:1 | Antes `#758173` (5.0:1); se aclara para leer mejor. |
| `#FFC48A` cálido | **Solo** lo que responde al puntero o al foco | 13.2:1 | Los tonos cálidos se perciben cercanos y avanzan sobre los fríos: señalan dónde actuar. |

Las asociaciones de color son tendencias culturales, no efectos garantizados; por eso cada elección se apoya además en contraste y en una función única.

## Hero

- La foto es la original, sin modificar (`foto-hero.webp`), con el efecto de silueta en CSS.
- Tipografía de RENZO: **Archivo Expanded Black** (SIL OFL), en plano y sin redondeos. Elegida entre seis compuestas sobre la foto: peso fuerte, cantos rectos y deja libre la cara. Renzo descartó las letras 3D y el personaje 3D.
- En vistas de menos de 860 px, el retrato de «Sobre mí» va de fondo, tenue, detrás del texto.

## Tecnologías

Cinta continua como la del portfolio original, con logotipos planos y más grandes. Se arrastra, se pausa con el botón y se mueve con las flechas. Al señalar un logotipo (o tocarlo), la cinta se detiene y aparecen al instante su placa de fondo, su color de marca, su nombre y su luz. Los logotipos negros usan luz blanca. Renzo descartó el anillo 3D.

## Proyectos

- **Sala** (≥ 1024 px con ratón): el scroll avanza entre las piezas; al señalar o enfocar una, viene al centro, en plano y siempre al mismo tamaño, con su ficha debajo (el nombre reserva su ancho, así que nunca pisa la descripción). Es CSS 3D para que las capturas sean nítidas y los enlaces, reales.
- **Recorrido** (móvil, táctil o ventana pequeña): flujo normal; la pieza se endereza al llegar al centro y la ficha siempre se lee.

- **Orden:** MySound, OBJECT, Sneaker landing (pedido por Renzo); después NutritionAgent, The Evolution, FechasVencimiento, CuentasClaras y Lanza la moneda.

## Rendimiento y respaldo

- No usa WebGL ni librerías 3D: la profundidad de la galería es CSS 3D.
- Con movimiento reducido: tecnologías en rejilla con sus nombres y proyectos en plano.
- Nada se descarga de terceros, así que la CSP no cambia.

## Formulario

Se mantiene la Vercel Function `api/contact.ts` con Resend. Ya es el backend mínimo necesario: oculta la clave, valida, limita envíos y filtra bots. Una base de datos solo haría falta para guardar los mensajes. El proyecto nuevo de Vercel necesita sus propias variables (`docs/BACKEND.md`).
