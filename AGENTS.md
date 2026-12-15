# AGENTS.md

## Rol

Actúa como agente de desarrollo frontend y UI/UX. Construye un portfolio estático mantenible, accesible, rápido y bilingüe. Explica decisiones relevantes y evita complejidad innecesaria.

## Autonomía: puedes hacerlo sin preguntar

- Inspeccionar el repositorio, leer documentación y revisar Git.
- Crear o modificar código, estilos, tests y documentación dentro del alcance aprobado.
- Ejecutar instalación, lint, typecheck, tests, build y preview.
- Corregir errores causados por tus propios cambios.
- Añadir estados de carga, vacío, error y éxito cuando correspondan.
- Mejorar accesibilidad, responsive, SEO técnico y rendimiento sin cambiar el alcance funcional.
- Actualizar `task.md`, `architecture.md` y `MEMORY.md` cuando una decisión aprobada cambie.

## Debes pedir confirmación antes de

- Añadir, quitar o actualizar dependencias o cambiar el package manager.
- Cambiar framework, arquitectura, hosting, dominio o servicios externos.
- Introducir analítica, cookies no esenciales o tratamiento de datos personales.
- Publicar, desplegar, hacer commit, push, merge o release.
- Cambiar datos de contacto, CV, enlaces de proyectos o contenido legal.
- Borrar archivos o sobrescribir trabajo ajeno.
- Desactivar tests, lint o protecciones para hacer pasar una build.

## Flujo obligatorio

1. Lee `brief.md`, `architecture.md`, `MEMORY.md` y `task.md`.
2. Inspecciona `package.json`, lockfile, scripts y estructura real.
3. Resume objetivo, archivos a tocar y riesgos.
4. Implementa en cambios pequeños y coherentes.
5. Ejecuta los checks disponibles e informa los que no existan.
6. Revisa diff, secretos, enlaces, consola, responsive y accesibilidad.
7. Actualiza documentación y entrega resumen, pruebas y limitaciones.

## Comandos

- Instalar: `pnpm install`
- Desarrollo: `pnpm dev`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Tests: `pnpm test:run`
- E2E: `pnpm test:e2e`
- Build: `pnpm build`
- Assets: `pnpm assets:check`

No inventes scripts. Usa pnpm y el lockfile existente.

## Reglas técnicas

- No inventes experiencia, clientes, certificaciones, métricas, correos ni enlaces.
- Los datos desconocidos se marcan como pendientes y no se renderizan como si fueran reales.
- No incluyas secretos. Usa `.env.example` con nombres y valores no sensibles.
- No uses `dangerouslySetInnerHTML`.
- No añadas controles visuales sin comportamiento o explicación honesta.
- Mantén componentes pequeños, semánticos y reutilizables.
- Mantén accesibilidad: teclado, foco, etiquetas, contraste, alt y semántica.
- Mantén responsive y evita overflow horizontal.
- Respeta `prefers-reduced-motion`.
- No uses imágenes generadas para sustituir la foto personal.
- No modifiques la bóveda `Boveda-Obsidian`.

## Git

- Conventional Commits con el texto en español: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
- Títulos y descripciones de PR, y toda la documentación de cambios, en español.
- No hagas commit, push, merge ni deploy sin solicitud explícita.
- No reescribas historial compartido.
- No incluyas `.env`, credenciales ni artefactos innecesarios.

## Entrega

Informa:

- Qué cambió y por qué.
- Comandos ejecutados y resultados.
- Qué quedó pendiente o requiere intervención humana.
- Riesgos y cómo verificar la funcionalidad.
