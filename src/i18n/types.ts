export type Locale = 'es' | 'en'

export type LocalizedText = {
  es: string
  en: string
}

export type Dictionary = {
  meta: {
    title: string
    description: string
  }
  nav: {
    label: string
    home: string
    about: string
    projects: string
    contact: string
    cv: string
    cvRequest: string
    github: string
    linkedin: string
    menu: string
    close: string
    language: string
  }
  hero: {
    role: string
    photoAlt: string
    scroll: string
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    statement: string
    focusLabel: string
    stackLabel: string
    stackValue: string
    nowLabel: string
    cv: string
    cvPending: string
    cvRequest: string
    techLabel: string
    techPause: string
    techResume: string
  }
  projects: {
    eyebrow: string
    title: string
    intro: string
    repo: string
    demo: string
    index: string
    year: string
    tech: string
    status: string
    previewPending: string
  }
  contact: {
    eyebrow: string
    title: string
    intro: string
    emailLabel: string
    copy: string
    copied: string
    copyError: string
    formTitle: string
    formIntro: string
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    message: string
    messagePlaceholder: string
    submit: string
    sending: string
    success: string
    error: string
    notConfigured: string
    notConfiguredHint: string
    honeypot: string
    required: string
    invalidName: string
    invalidEmail: string
    invalidMessage: string
    formLabel: string
    socialLabel: string
  }
  footer: {
    backToTop: string
    builtWith: string
  }
  common: {
    external: string
    pending: string
    close: string
  }
}

