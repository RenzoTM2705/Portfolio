import { afterEach, describe, expect, it, vi } from 'vitest'
import { isAllowedOrigin } from '../../api/contact'
import { normalizeSiteUrl } from '../../vite.config'

afterEach(() => vi.unstubAllEnvs())

describe('normalizeSiteUrl', () => {
  it('añade https:// a un dominio sin protocolo', () => {
    expect(normalizeSiteUrl('renzo-taypicahuana.vercel.app')).toBe(
      'https://renzo-taypicahuana.vercel.app',
    )
  })

  it('respeta el protocolo y quita la barra final', () => {
    expect(normalizeSiteUrl('https://renzo.dev/')).toBe('https://renzo.dev')
    expect(normalizeSiteUrl(' http://localhost:5173// ')).toBe('http://localhost:5173')
  })

  it('usa http:// para localhost sin protocolo', () => {
    expect(normalizeSiteUrl('localhost:4173')).toBe('http://localhost:4173')
  })
})

describe('origen permitido con VITE_SITE_URL sin protocolo', () => {
  it('acepta el dominio aunque la variable no lleve https://', () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VITE_SITE_URL', 'renzo.dev')
    expect(isAllowedOrigin('https://renzo.dev')).toBe(true)
    expect(isAllowedOrigin('https://otro.dev')).toBe(false)
  })
})
