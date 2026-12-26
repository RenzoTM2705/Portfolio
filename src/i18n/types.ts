export type Locale = 'es' | 'en'

export type LocalizedText = {
  es: string
  en: string
}

export type Dictionary = {
  meta: {
    title: string
    description: string
    projectsTitle: string
    projectsDescription: string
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
    title: string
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
    title: string
    intro: string
    repo: string
    demo: string
    year: string
    tech: string
    status: string
    previewPending: string
    screenshot: string
    viewAll: string
    index: string
    console: string
    cartridges: string
    choose: string
    chooseText: string
    previous: string
    next: string
  }
  projectsPage: {
    title: string
    intro: string
    back: string
  }
  contact: {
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
    rateLimit: string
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

