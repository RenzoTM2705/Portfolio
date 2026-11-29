export type ContactPayload = {
  name: string
  email: string
  message: string
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'error' | 'spam' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>

export function validateContact(
  values: ContactPayload,
  messages: {
    invalidName: string
    invalidEmail: string
    invalidMessage: string
  },
): FieldErrors {
  const errors: FieldErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = messages.invalidName
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = messages.invalidEmail
  }

  if (values.message.trim().length < 10) {
    errors.message = messages.invalidMessage
  }

  return errors
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim())
}

export async function submitContact(
  payload: ContactPayload,
  honeypot: string,
): Promise<SubmitResult> {
  if (honeypot.trim().length > 0) {
    return { ok: false, reason: 'spam' }
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

  if (!endpoint) {
    return { ok: false, reason: 'not-configured' }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        // Formspree: asunto para tu bandeja y honeypot nativo (ya filtramos antes).
        _subject: 'Contacto desde el portfolio de Renzo',
        _gotcha: '',
      }),
    })

    if (!response.ok) {
      return { ok: false, reason: 'error' }
    }

    // No afirmamos éxito salvo que el servidor lo acepte; si marca `ok:false`, es error.
    try {
      const data: unknown = await response.json()
      if (
        data !== null &&
        typeof data === 'object' &&
        'ok' in data &&
        (data as { ok?: unknown }).ok === false
      ) {
        return { ok: false, reason: 'error' }
      }
    } catch {
      /* respuesta sin JSON válido pero HTTP OK: el servidor aceptó */
    }

    return { ok: true }
  } catch {
    return { ok: false, reason: 'error' }
  }
}
