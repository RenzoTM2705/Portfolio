# Backend del formulario

## Arquitectura

- El formulario hace `POST /api/contact` al mismo dominio. No hay endpoint de terceros en el cliente.
- `/api/contact` es una **Vercel Function** (`api/contact.ts`) que valida el mensaje y lo envía por la API REST de **Resend**.
- El correo del destinatario y la API key viven solo en variables de entorno del servidor.
- No se guarda ningún mensaje en base de datos: el correo es el único destino.
- No se usa Formspree ni `VITE_CONTACT_ENDPOINT`.

## ¿Por qué no Supabase?

Para un solo formulario, Supabase añadiría proyecto, tabla, políticas RLS, Edge Function y un proveedor de correo (Resend o SMTP) igualmente. Vercel Functions + Resend evita esa capa y mantiene un único despliegue. Si más adelante quieres guardar los mensajes, se puede añadir una tabla y escribir en ella desde la misma función sin cambiar el cliente.

## Variables de entorno

Configúralas en Vercel → **Project → Settings → Environment Variables** para Production, Preview y Development. No las escribas en el repositorio.

| Variable | Ámbito | Obligatoria | Uso |
|---|---|---|---|
| `RESEND_API_KEY` | Servidor | Sí | API key de Resend con permiso de envío. |
| `CONTACT_TO_EMAIL` | Servidor | Sí | Correo que recibe los mensajes. |
| `CONTACT_FROM_EMAIL` | Servidor | No | Remitente verificado. Por defecto: `Portfolio RENZO <onboarding@resend.dev>`. |
| `CONTACT_ALLOWED_ORIGINS` | Servidor | No | Orígenes extra separados por coma (dominio propio, previews). |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Servidor | No (recomendado) | Redis de Upstash para el límite de envíos global. También vale `KV_REST_API_URL` / `KV_REST_API_TOKEN`. |
| `VITE_SITE_URL` | Público | No | URL pública sin barra final. Si falta, se usa `VERCEL_PROJECT_PRODUCTION_URL`. |

`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` y `CONTACT_ALLOWED_ORIGINS` **no** llevan el prefijo `VITE_`: no se exponen al navegador.

## Configurar Resend

1. Crea una cuenta en [resend.com](https://resend.com) con el correo que recibirá los mensajes.
2. Ve a **API Keys → Create API Key** y copia la clave.
3. En Vercel añade:
   - `RESEND_API_KEY` = la clave copiada.
   - `CONTACT_TO_EMAIL` = tu correo.
   - `CONTACT_FROM_EMAIL` = `Portfolio RENZO <onboarding@resend.dev>` (para pruebas).
4. Redeploy y prueba el formulario.

Con `onboarding@resend.dev` solo puedes enviar al correo de la cuenta de Resend. Para enviar desde tu propio dominio:

1. En Resend → **Domains**, añade y verifica el dominio (registros DNS).
2. Cambia `CONTACT_FROM_EMAIL` a algo como `Portfolio RENZO <contacto@tudominio.com>`.
3. Redeploy.

## Seguridad y anti-spam

- Honeypot `contact_hp`: si llega relleno, el backend responde `200` sin enviar nada. Se usa un nombre que los gestores de contraseñas no autocompletan y se ignoran LastPass/1Password.
- Comprobación de `Origin`: es obligatoria (sin ella responde `403`, porque los navegadores siempre la envían en un POST) y solo acepta el dominio del sitio, el dominio de producción de Vercel y los despliegues de preview. `CONTACT_ALLOWED_ORIGINS` permite añadir orígenes.
- Límite de 5 envíos por IP cada 10 minutos. Si existen `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` (o `KV_REST_API_URL` y `KV_REST_API_TOKEN`, que crea Vercel Marketplace al instalar Upstash), el contador se guarda en Redis y es global entre instancias; la IP se guarda como hash SHA-256. Sin esas variables, o si Redis falla, se usa un límite en memoria por instancia.
- Límites de longitud: nombre 100, correo 200, mensaje 5000 caracteres; cuerpo máximo 20 KB.
- El HTML del correo escapa el contenido del visitante.
- No se registran en consola el mensaje ni el correo del visitante.

## Respuestas

| Código | Significado |
|---|---|
| `200` | Enviado, o honeypot descartado en silencio. |
| `400` | Datos inválidos. |
| `403` | Origen no permitido. |
| `405` | Método distinto de `POST`. |
| `413` | Cuerpo demasiado grande. |
| `429` | Demasiados intentos. |
| `502` | Resend rechazó el envío. |
| `503` | Faltan variables de entorno del servidor. |

El cliente solo muestra éxito con `200` y `{ ok: true }`. Cualquier otro caso muestra un error honesto o el aviso de demasiados intentos.

## Probar en local

`pnpm dev` solo levanta el frontend: `/api/contact` no existe ahí. Para probar el backend completo usa la CLI de Vercel:

```bash
vercel login
vercel dev
```

Define las variables en tu entorno (o en Vercel) antes de arrancar. No subas `.env` ni `.env.local` al repositorio.

También puedes probar el endpoint directo con `curl`:

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d '{"name":"Prueba","email":"tu@correo.com","message":"Mensaje de prueba con más de diez caracteres.","contact_hp":""}'
```

Con el remitente de pruebas de Resend, `CONTACT_TO_EMAIL` debe ser el correo de la cuenta de Resend.

## Despliegue

1. Haz push de la rama.
2. Vercel compila el frontend (`pnpm build` → `dist`) y detecta `api/contact.ts` como función.
3. Configura las variables de entorno.
4. Redeploy y envía un mensaje real desde el sitio desplegado.
5. Revisa la bandeja de `CONTACT_TO_EMAIL` y la sección **Emails** de Resend.
