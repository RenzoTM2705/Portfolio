export type ContactPayload = {
  name: string
  email: string
  message: string
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'error' | 'spam' | 'rate-limit' }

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

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        contact_hp: '',
      }),
    })

    if (response.status === 429) {
      return { ok: false, reason: 'rate-limit' }
    }

    if (!response.ok) {
      return { ok: false, reason: 'error' }
    }

    // Solo afirmamos éxito si el backend lo confirma explícitamente.
    const data: unknown = await response.json()
    if (
      data !== null &&
      typeof data === 'object' &&
      'ok' in data &&
      (data as { ok?: unknown }).ok === true
    ) {
      return { ok: true }
    }

    return { ok: false, reason: 'error' }
  } catch {
    return { ok: false, reason: 'error' }
  }
}
