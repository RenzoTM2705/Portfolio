import { createHash } from 'node:crypto'

type ApiRequest = {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
}

type ApiResponse = {
  status: (code: number) => ApiResponse
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => void
}

type ContactBody = {
  name?: unknown
  email?: unknown
  message?: unknown
  contact_hp?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_NAME = 100
const MAX_EMAIL = 200
const MAX_MESSAGE = 5000
const MAX_BODY_BYTES = 20_000
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_RATE_KEYS = 5000
const DEFAULT_FROM = 'Portfolio RENZO <onboarding@resend.dev>'

const RATE_WINDOW_SECONDS = RATE_WINDOW_MS / 1000

// Respaldo en memoria: solo cuenta dentro de una instancia de la función.
const attempts = new Map<string, number[]>()

function firstHeader(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

function clientIp(req: ApiRequest): string {
  const forwarded = firstHeader(req.headers['x-forwarded-for'])
  return forwarded?.split(',')[0]?.trim() || firstHeader(req.headers['x-real-ip']) || 'unknown'
}

function isRateLimitedInMemory(ip: string): boolean {
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS)

  if (recent.length >= RATE_LIMIT) {
    attempts.set(ip, recent)
    return true
  }

  recent.push(now)
  attempts.set(ip, recent)

  if (attempts.size > MAX_RATE_KEYS) {
    for (const [key, times] of attempts) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) attempts.delete(key)
    }
    if (attempts.size > MAX_RATE_KEYS) attempts.clear()
  }

  return false
}

/**
 * Credenciales REST de Redis (Upstash). Vercel Marketplace las expone como
 * `KV_REST_API_*`; Upstash directo, como `UPSTASH_REDIS_REST_*`.
 */
function redisConfig(): { url: string; token: string } | null {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL)?.trim()
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)?.trim()
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null
}

/**
 * Ventana fija compartida entre instancias: INCR + EXPIRE NX en una sola llamada.
 * La IP se guarda como hash para no almacenar datos personales en claro.
 * Devuelve `null` si Redis no está configurado o falla, para usar el respaldo.
 */
async function isRateLimitedInRedis(ip: string): Promise<boolean | null> {
  const config = redisConfig()
  if (!config) return null

  const key = `contact:rl:${createHash('sha256').update(ip).digest('hex').slice(0, 32)}`

  try {
    const response = await fetch(`${config.url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, RATE_WINDOW_SECONDS, 'NX'],
      ]),
    })

    if (!response.ok) {
      console.error(`contact: Redis respondió ${response.status}`)
      return null
    }

    const [incr] = (await response.json()) as Array<{ result?: unknown }>
    const count = Number(incr?.result)
    return Number.isFinite(count) ? count > RATE_LIMIT : null
  } catch {
    console.error('contact: fallo de red al llamar a Redis')
    return null
  }
}

async function isRateLimited(ip: string): Promise<boolean> {
  const shared = await isRateLimitedInRedis(ip)
  return shared ?? isRateLimitedInMemory(ip)
}

function normalizeOrigin(value: string | undefined): string | null {
  if (!value) return null

  // Admite dominios sin protocolo (p. ej. `VITE_SITE_URL=renzo.dev`).
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`

  try {
    return new URL(withScheme).origin
  } catch {
    return null
  }
}

function allowedOrigins(): Set<string> {
  const values = [
    process.env.VITE_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : undefined,
    ...(process.env.CONTACT_ALLOWED_ORIGINS?.split(',') ?? []),
  ]

  return new Set(
    values
      .map((value) => normalizeOrigin(value?.trim()))
      .filter((value): value is string => value !== null),
  )
}

export function isAllowedOrigin(origin: string | undefined): boolean {
  // Los navegadores siempre envían `Origin` en un POST con fetch; si falta,
  // la petición no viene del formulario (curl, scripts) y se rechaza.
  if (!origin) return false

  const normalized = normalizeOrigin(origin)
  if (!normalized) return false

  if (process.env.NODE_ENV !== 'production' && /^https?:\/\/localhost(:\d+)?$/.test(normalized)) {
    return true
  }

  return allowedOrigins().has(normalized)
}

function parseBody(body: unknown): ContactBody | null {
  if (Buffer.isBuffer(body)) body = body.toString('utf8')

  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return null
    }
  }

  if (body && typeof body === 'object' && !Array.isArray(body)) {
    return body as ContactBody
  }

  return null
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;'
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '"':
        return '&quot;'
      default:
        return '&#39;'
    }
  })
}

function reply(res: ApiResponse, status: number, body: unknown): void {
  res.setHeader('Cache-Control', 'no-store')
  res.status(status).json(body)
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    reply(res, 405, { ok: false, error: 'method' })
    return
  }

  if (!isAllowedOrigin(firstHeader(req.headers.origin))) {
    reply(res, 403, { ok: false, error: 'origin' })
    return
  }

  const contentLength = Number(firstHeader(req.headers['content-length']) ?? 0)
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    reply(res, 413, { ok: false, error: 'too-large' })
    return
  }

  const raw = parseBody(req.body)
  if (!raw) {
    reply(res, 400, { ok: false, error: 'invalid' })
    return
  }

  // Honeypot: un humano nunca lo rellena. Respondemos ok para no dar pistas a los bots.
  if (typeof raw.contact_hp === 'string' && raw.contact_hp.trim().length > 0) {
    reply(res, 200, { ok: true })
    return
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const email = typeof raw.email === 'string' ? raw.email.trim() : ''
  const message = typeof raw.message === 'string' ? raw.message.trim() : ''

  if (
    name.length < 2 ||
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    !EMAIL_PATTERN.test(email) ||
    message.length < 10 ||
    message.length > MAX_MESSAGE
  ) {
    reply(res, 400, { ok: false, error: 'invalid' })
    return
  }

  if (await isRateLimited(clientIp(req))) {
    reply(res, 429, { ok: false, error: 'rate-limit' })
    return
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM

  if (!apiKey || !to) {
    console.error('contact: falta RESEND_API_KEY o CONTACT_TO_EMAIL')
    reply(res, 503, { ok: false, error: 'server' })
    return
  }

  const safeName = name.replace(/[\r\n]+/g, ' ')
  const text = `Nombre: ${name}\nCorreo: ${email}\n\n${message}`
  const html = `
    <h2>Nuevo mensaje del portfolio</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
    <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
    <p><strong>Mensaje:</strong></p>
    <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
  `

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Contacto desde el portfolio — ${safeName}`,
        text,
        html,
      }),
    })

    if (!response.ok) {
      // No registramos el contenido del mensaje ni el correo del visitante.
      console.error(`contact: Resend respondió ${response.status}`)
      reply(res, 502, { ok: false, error: 'email' })
      return
    }

    reply(res, 200, { ok: true })
  } catch {
    console.error('contact: fallo de red al llamar a Resend')
    reply(res, 502, { ok: false, error: 'email' })
  }
}
