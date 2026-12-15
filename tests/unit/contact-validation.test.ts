import { afterEach, describe, expect, it, vi } from 'vitest'
import { submitContact, validateContact } from '../../src/lib/contact'

const messages = {
  invalidName: 'nombre',
  invalidEmail: 'correo',
  invalidMessage: 'mensaje',
}

afterEach(() => vi.unstubAllGlobals())

describe('validateContact', () => {
  it('no devuelve errores con datos válidos', () => {
    expect(
      validateContact(
        { name: 'Ana', email: 'ana@example.com', message: 'Un mensaje suficientemente largo' },
        messages,
      ),
    ).toEqual({})
  })

  it('marca cada campo inválido con su mensaje', () => {
    expect(validateContact({ name: ' A ', email: 'ana@', message: 'corto' }, messages)).toEqual({
      name: 'nombre',
      email: 'correo',
      message: 'mensaje',
    })
  })
})

describe('submitContact', () => {
  const payload = { name: 'Ana', email: 'ana@example.com', message: 'Un mensaje de prueba' }

  it('no llama al backend si el honeypot está relleno', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    expect(await submitContact(payload, 'bot')).toEqual({ ok: false, reason: 'spam' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('solo confirma éxito si el backend responde ok:true', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"ok":true}', { status: 200 })))
    expect(await submitContact(payload, '')).toEqual({ ok: true })

    vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 200 })))
    expect(await submitContact(payload, '')).toEqual({ ok: false, reason: 'error' })
  })

  it('distingue el límite de intentos', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 429 })))
    expect(await submitContact(payload, '')).toEqual({ ok: false, reason: 'rate-limit' })
  })
})
