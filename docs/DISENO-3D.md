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

- La foto es la original, sin modificar (`foto-hero.webp`), con el efecto de silueta en CSS. No carga Three.js.
- Tipografía de RENZO: **Archivo Expanded Black** (SIL OFL), en plano y sin redondeos. Elegida entre seis compuestas sobre la foto: peso fuerte, cantos rectos y deja libre la cara. Renzo descartó las letras 3D y el personaje 3D.
- En vistas de menos de 860 px, el retrato de «Sobre mí» va de fondo, tenue, detrás del texto.

## Tecnologías

Anillo de 20 placas macizas, sin borde, vistas desde abajo con gran angular, según la referencia de Renzo (rótulo 3D en abanico, grueso y brillante). La placa evita que se vea a través de los logotipos. Las que aún no llegan al frente se ven al fondo, con el logotipo también en la cara posterior.

- Con el cursor encima el anillo se detiene al instante, pero la placa solo va al centro tras 230 ms: así no reacciona al ratón de paso.
- Tras centrarse, hay que mover el cursor 48 px para elegir otra; el giro no encadena selecciones solo.
- También: arrastre con inercia, toque, botón de pausa, flechas y Escape. El logotipo elegido toma su color de marca e ilumina el fondo; los logotipos negros usan luz blanca.

## Proyectos

- **Sala** (≥ 1024 px con ratón): el scroll avanza entre las piezas; al señalar o enfocar una, viene al centro, en plano y siempre al mismo tamaño, con su ficha debajo (el nombre reserva su ancho, así que nunca pisa la descripción). Es CSS 3D para que las capturas sean nítidas y los enlaces, reales.
- **Recorrido** (móvil, táctil o ventana pequeña): flujo normal; la pieza se endereza al llegar al centro y la ficha siempre se lee.

- **Orden:** MySound, OBJECT, Sneaker landing (pedido por Renzo); después NutritionAgent, The Evolution, FechasVencimiento, CuentasClaras y Lanza la moneda.

## Rendimiento y respaldo

- Three.js (unos 274 KB comprimidos) se carga aparte, después del contenido.
- La escena se pausa fuera de pantalla y limita la densidad de píxeles.
- Sin WebGL: lista de tecnologías. Con movimiento reducido: anillo sin giro automático y proyectos en plano.
- Nada se descarga de terceros, así que la CSP no cambia.

## Formulario

Se mantiene la Vercel Function `api/contact.ts` con Resend. Ya es el backend mínimo necesario: oculta la clave, valida, limita envíos y filtra bots. Una base de datos solo haría falta para guardar los mensajes. El proyecto nuevo de Vercel necesita sus propias variables (`docs/BACKEND.md`).
