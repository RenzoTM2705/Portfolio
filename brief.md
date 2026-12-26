# Brief — Portfolio RENZO

> Documento de alcance. Los datos no confirmados se marcan como **Pendiente**. No se inventan clientes, experiencia, certificaciones ni resultados.

## Resumen

- **Nombre:** RENZO
- **Tipo:** Portfolio personal de una sola página.
- **Objetivo:** Presentar el perfil, los proyectos y una vía de contacto directa con una identidad visual editorial, oscura y orgánica.
- **Audiencia:** Equipos de producto, reclutadores técnicos y clientes que buscan desarrollo frontend.
- **Problema que resuelve:** Reunir en un solo lugar una presentación profesional, proyectos reales y contacto, sin depender de una plantilla genérica.

## Alcance inicial

- **Página:** una sola página con cuatro secciones: Inicio (hero), Sobre mí, Proyectos y Contacto.
- **Navegación:** flotante, con GitHub, Inicio, Sobre mí, Proyectos, Contacto, CV y selector ES/EN.
- **Idiomas:** español e inglés, cambio instantáneo sin recarga, persistencia en `localStorage`.
- **Hero:** composición tipográfica a pantalla completa con efecto de silueta sobre una foto PNG transparente.
- **Sobre mí:** presentación profesional, cinta de tecnologías y acceso al CV.
- **Proyectos:** consola de cartuchos en inicio; en su página, galería 3D que se recorre con el scroll en escritorio y una columna en móvil.
- **Contacto:** copia de correo y formulario validado con backend propio (Vercel Functions + Resend).
- **Fuera de alcance por ahora:** blog, CMS, base de datos, autenticación, pagos, multi-página, panel de administración.

## Contenido y marca

- **Identidad:** RENZO.
- **Tono:** directo, humano, técnico sin tecnicismos innecesarios.
- **Paleta:**
  - Fondo: `#020402`
  - Texto principal: `#C6DEC6`
  - Resaltado: `#C5EFCB`
  - Acento: `#A9C5A0`
  - Secundario: `#8B988A`
  - Luz cálida (solo interacción): `#FFC48A`
- **Tipografía:**
  - Display: **Archivo Expanded Black** (SIL OFL), solo para RENZO.
  - Texto e interfaz: **Manrope Variable**.
- **Dirección visual:** editorial, orgánica, mucho aire, líneas finas, radios asimétricos, grano sutil y movimiento contenido.
- **Imágenes:** foto personal WebP con transparencia para el hero y una imagen en blanco y negro como fondo sutil de «Sobre mí». No se generará ni alterará el rostro o el cuerpo.

### Datos de contacto y enlaces

| Dato | Valor | Estado |
|---|---|---|
| Correo | `renzo.tm.dev@gmail.com` | Correo público de contacto; también recibe el formulario. |
| GitHub | `https://github.com/RenzoTM2705` | Tomado de los remotos de tus repositorios; confirmar. |
| CV | — | Pendiente de PDF. |
| Dominio | — | Pendiente. |
| Ubicación | — | Pendiente; no se publica. |

## Requisitos funcionales

| ID | Requisito | Prioridad | Criterio de aceptación |
|---|---|---|---|
| RF-01 | Navegación por anclas entre las cuatro secciones | Must | Enlaces nativos, scroll suave, offset correcto y sección activa visible. |
| RF-02 | Cambio ES/EN sin recarga | Must | Todo el texto cambia, el scroll se conserva y la preferencia persiste. |
| RF-03 | Hero con efecto de silueta | Must | Relleno fuera de la silueta, contorno sobre ella y foto visible por el interior de las letras. |
| RF-04 | Cinta de tecnologías | Must | Se arrastra, se pausa y se mueve con flechas; al señalar o tocar un logotipo se detiene y muestra fondo, color, nombre y luz. |
| RF-05 | CV | Should | Descarga si existe el PDF; si no, ofrece solicitud honesta por contacto. |
| RF-06 | Galería de proyectos | Must | Piezas flotantes por orden de importancia que se ponen en plano y muestran su ficha con ratón, foco o tacto. |
| RF-07 | Copiar correo | Must | Clipboard API con fallback, confirmación visual y `aria-live`. |
| RF-08 | Formulario de contacto | Must | Labels visibles, validación accesible, estados de envío y error; sin éxito simulado. |
| RF-09 | Responsive | Must | Sin overflow horizontal en 320, 375, 390, 768, 1024, 1440 y 1920 px. |
| RF-10 | Accesibilidad | Must | Teclado, foco visible, contraste, alt, labels, reduced motion y semántica. |

## Requisitos no funcionales

- **Rendimiento:** assets optimizados, fuentes WOFF2, animaciones con `transform`/`opacity`, profundidad con CSS 3D, sin librerías.
- **Accesibilidad:** objetivo WCAG 2.2 AA cuando sea viable.
- **SEO:** title, description, Open Graph, HTML semántico, robots. Sitemap y canonical cuando exista dominio.
- **Privacidad:** sin cookies no esenciales ni analítica hasta la fase 10.
- **Navegadores:** versiones actuales de Chrome, Edge, Firefox y Safari.

## Integraciones

| Integración | Estado | Fase |
|---|---|---|
| Envío del formulario | Implementado; Vercel Function `/api/contact` + Resend | 10 |
| Analítica | Pendiente de proveedor, hosting y consentimiento | 10 |
| GitHub | Enlace externo | 1 |
| CV | Archivo PDF pendiente | 5 |

## Entregables y aceptación

- [x] Secciones y navegación implementadas.
- [x] i18n completo y persistente.
- [x] Hero con foto real y fuente Zoon Hoot.
- [ ] Proyectos reales con enlaces verificados y datos confirmados.
- [ ] CV y correo confirmados.
- [x] Formulario conectado a backend propio (Vercel Functions + Resend).
- [ ] Analítica conectada en fase 10.
- [x] QA, build y documentación actualizados.

## Preguntas abiertas

- [ ] Confirmar correo público y URL de GitHub.
- [ ] Entregar CV PDF.
- [ ] Confirmar datos de cada proyecto y añadir previews.
- [ ] Definir dominio, hosting y proveedor de analítica.
- [x] Servicio de envío del formulario: Vercel Functions + Resend.
