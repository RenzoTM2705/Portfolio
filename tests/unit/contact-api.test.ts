import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import handler, { isAllowedOrigin } from '../../api/contact'

type Captured = { status: number; body: unknown; headers: Record<string, string> }

let ipCounter = 0

function request(overrides: {
  method?: string
  origin?: string | null
  body?: unknown
  ip?: string
} = {}) {
  ipCounter += 1
  const headers: Record<string, string> = {
    'x-forwarded-for': overrides.ip ?? `10.0.0.${ipCounter}`,
  }
  if (overrides.origin !== null) headers.origin = overrides.origin ?? 'http://localhost:5173'

  return {
    method: overrides.method ?? 'POST',
    headers,
    body: overrides.body ?? {
      name: 'Ana',
      email: 'ana@example.com',
      message: 'Hola, me interesa tu trabajo.',
    },
  }
}

function response() {
  const captured: Captured = { status: 0, body: undefined, headers: {} }
  const res = {
    status(code: number) {
      captured.status = code
      return res
    },
    json(body: unknown) {
      captured.body = body
    },
    setHeader(name: string, value: string) {
      captured.headers[name] = value
    },
  }
  return { res, captured }
}

async function send(overrides: Parameters<typeof request>[0] = {}) {
  const { res, captured } = response()
  await handler(request(overrides), res)
  return captured
}

const resendOk = () => new Response(JSON.stringify({ id: 'x' }), { status: 200 })

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 're_test')
  vi.stubEnv('CONTACT_TO_EMAIL', 'destino@example.com')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
  vi.stubEnv('KV_REST_API_URL', '')
  vi.stubEnv('KV_REST_API_TOKEN', '')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('isAllowedOrigin', () => {
  it('rechaza peticiones sin Origin', () => {
    expect(isAllowedOrigin(undefined)).toBe(false)
  })

  it('acepta localhost fuera de producción', () => {
    expect(isAllowedOrigin('http://localhost:5173')).toBe(true)
  })

  it('rechaza orígenes desconocidos y acepta los configurados', () => {
    expect(isAllowedOrigin('https://malicioso.example')).toBe(false)
    vi.stubEnv('CONTACT_ALLOWED_ORIGINS', 'https://renzo.dev')
    expect(isAllowedOrigin('https://renzo.dev')).toBe(true)
  })
})

describe('POST /api/contact', () => {
  it('responde 405 a otros métodos', async () => {
    expect((await send({ method: 'GET' })).status).toBe(405)
  })

  it('responde 403 si falta la cabecera Origin', async () => {
    expect((await send({ origin: null })).status).toBe(403)
  })

  it('responde 400 con datos inválidos', async () => {
    const result = await send({ body: { name: 'A', email: 'no-es-correo', message: 'corto' } })
    expect(result.status).toBe(400)
  })

  it('finge éxito con el honeypot relleno y no envía correo', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const result = await send({
      body: { name: 'Bot', email: 'bot@example.com', message: 'Spam spam spam', contact_hp: 'x' },
    })
    expect(result.status).toBe(200)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('responde 503 si faltan las variables de Resend', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    expect((await send()).status).toBe(503)
  })

  it('envía el correo con Resend y responde ok', async () => {
    const fetchMock = vi.fn(async () => resendOk())
    vi.stubGlobal('fetch', fetchMock)
    const result = await send()
    expect(result.status).toBe(200)
    expect(result.body).toEqual({ ok: true })
    expect(fetchMock).toHaveBeenCalledWith('https://api.resend.com/emails', expect.anything())
  })

  it('limita a 5 envíos por IP con el respaldo en memoria', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => resendOk()))
    const statuses = []
    for (let i = 0; i < 6; i += 1) statuses.push((await send({ ip: '192.0.2.50' })).status)
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429])
  })

  it('usa Redis cuando está configurado y guarda la IP como hash', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token')
    const fetchMock = vi.fn(async (url: string, _init?: RequestInit) => {
      void _init
      return url.endsWith('/pipeline')
        ? new Response(JSON.stringify([{ result: 6 }, { result: 0 }]), { status: 200 })
        : resendOk()
    })
    vi.stubGlobal('fetch', fetchMock)

    const result = await send({ ip: '198.51.100.7' })
    expect(result.status).toBe(429)

    const [, init] = fetchMock.mock.calls[0]
    expect(String(init?.body)).not.toContain('198.51.100.7')
    expect(String(init?.body)).toContain('EXPIRE')
  })

  it('vuelve al límite en memoria si Redis falla', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token')
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) =>
        url.endsWith('/pipeline') ? new Response('error', { status: 500 }) : resendOk(),
      ),
    )
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await send()).status).toBe(200)
  })
})
