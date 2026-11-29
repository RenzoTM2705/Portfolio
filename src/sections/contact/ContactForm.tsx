import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Field } from '../../components/forms/Field'
import { useLanguage } from '../../i18n/LanguageContext'
import { cx } from '../../lib/cx'
import {
  submitContact,
  validateContact,
  type ContactPayload,
  type FieldErrors,
} from '../../lib/contact'
import { buttonClass } from '../../components/ui/buttonClasses'
import { Icon } from '../../components/ui/Icon'

type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'not-configured'

const EMPTY_VALUES: ContactPayload = { name: '', email: '', message: '' }

const inputClass =
  'min-h-12 w-full rounded-sm border border-line bg-bg/45 px-[0.85rem] py-[0.72rem] text-sm leading-[1.5] text-text transition-colors duration-200 placeholder:text-muted placeholder:opacity-80 hover:border-line-strong focus-visible:border-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight aria-[invalid=true]:border-text aria-[invalid=true]:bg-text/4'

export function ContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState<ContactPayload>(EMPTY_VALUES)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const fieldRefs = {
    name: nameRef,
    email: emailRef,
    message: messageRef,
  }

  const messages = {
    invalidName: t.contact.invalidName,
    invalidEmail: t.contact.invalidEmail,
    invalidMessage: t.contact.invalidMessage,
  }

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as keyof ContactPayload
    const value = event.target.value

    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (status !== 'sending') setStatus('idle')
  }

  const handleBlur = (field: keyof ContactPayload) => {
    const nextErrors = validateContact(values, messages)
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateContact(values, messages)
    setErrors(nextErrors)

    const firstInvalid = (['name', 'email', 'message'] as const).find(
      (field) => nextErrors[field],
    )

    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    setStatus('sending')

    const result = await submitContact(values, honeypot)

    if (result.ok) {
      setStatus('success')
      setValues(EMPTY_VALUES)
      setErrors({})
      return
    }

    if (result.reason === 'not-configured') {
      setStatus('not-configured')
      return
    }

    setStatus('error')
  }

  const describedBy = (field: keyof ContactPayload) =>
    errors[field] ? `${field}-error` : undefined

  return (
    <form
      className="grid gap-[1.15rem] rounded-organic border border-line p-[clamp(1.25rem,3vw,2rem)] [background:linear-gradient(155deg,rgb(198_222_198_/_4%),transparent_40%),var(--color-bg-soft)]"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
    >
      <div className="grid gap-[0.45rem] pb-2">
        <h3
          id="contact-form-title"
          className="font-body text-xl font-[650] leading-[1.12] tracking-[-0.02em]"
        >
          {t.contact.formTitle}
        </h3>
        <p className="text-xs text-muted">{t.contact.formIntro}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label={t.contact.name} required error={errors.name}>
          <input
            ref={nameRef}
            id="name"
            name="name"
            className={inputClass}
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={() => handleBlur('name')}
            placeholder={t.contact.namePlaceholder}
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
          />
        </Field>

        <Field id="email" label={t.contact.email} required error={errors.email}>
          <input
            ref={emailRef}
            id="email"
            name="email"
            className={inputClass}
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={() => handleBlur('email')}
            placeholder={t.contact.emailPlaceholder}
            autoComplete="email"
            inputMode="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
          />
        </Field>
      </div>

      <Field id="message" label={t.contact.message} required error={errors.message}>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          className={cx(inputClass, 'min-h-[8.5rem]')}
          value={values.message}
          onChange={handleChange}
          onBlur={() => handleBlur('message')}
          placeholder={t.contact.messagePlaceholder}
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
        />
      </Field>

      <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">{t.contact.honeypot}</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="flex flex-col items-stretch justify-between gap-4 pt-[0.35rem] sm:flex-row sm:items-center">
        <button
          type="submit"
          className={cx(buttonClass({ variant: 'primary' }), 'w-full sm:w-auto')}
          disabled={status === 'sending'}
        >
          <Icon name="mail" size={15} />
          {status === 'sending' ? t.contact.sending : t.contact.submit}
        </button>

      </div>

      <div className="min-h-[1.4rem]" aria-live="polite">
        {status === 'not-configured' ? (
          <div className="grid gap-[0.35rem] rounded-sm border border-line-strong bg-highlight/5 px-4 py-[0.9rem] text-xs leading-[1.55] text-muted [&_strong]:text-sm [&_strong]:text-text">
            <strong>{t.contact.notConfigured}</strong>
            <span>{t.contact.notConfiguredHint}</span>
          </div>
        ) : null}

        {status === 'success' ? (
          <p className="rounded-sm border border-line-strong px-4 py-[0.9rem] text-sm font-[650] text-highlight">
            {t.contact.success}
          </p>
        ) : null}

        {status === 'error' ? (
          <p className="rounded-sm border border-line-strong px-4 py-[0.9rem] text-sm text-text">
            {t.contact.error}
          </p>
        ) : null}
      </div>
    </form>
  )
}
