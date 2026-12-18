export type NavKey = 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact'

export interface SkillItem {
  name: string
  use: string
  appears: string
}

export interface SkillGroup {
  id: string
  name: string
  note: string
  items: SkillItem[]
}

export interface Panel {
  title: string
  body: string
  linkLabel: string
  to: string
}

export interface CaseStudy {
  name: string
  tagline: string
  status: string
  role: string
  overview: string
  problem: string
  objectives: string[]
  stackNote: string
  features: { title: string; body: string }[]
  decision: { title: string; body: string }
  evidence: { label: string; caption: string }[]
  diagramCaption: string
  scopeNote: string
}

export interface Content {
  meta: { title: string; description: string }
  nav: Record<NavKey | 'work' | 'home' | 'menu' | 'close', string>
  ui: {
    skipToContent: string
    readCaseStudy: string
    backToIndex: string
    backToTop: string
    status: string
    role: string
    stack: string
    problem: string
    overview: string
    objectives: string
    architecture: string
    features: string
    decision: string
    evidence: string
    illustrative: string
    illustrativeNote: string
    diagramNote: string
    allProjects: string
    nextProject: string
    prevProject: string
    languageToggle: string
    languageTarget: string
    mascotToggleShow: string
    mascotToggleHide: string
    mascotLabel: string
    dragHint: string
    moveNextDock: string
    caseIndex: string
    world: string
    progress: string
    openCase: string
  }
  hero: {
    kicker: string
    name: string
    role: string
    locator: string
    lede: string
    takeaway: string
    cta: string
    secondary: string
    scrollHint: string
    facts: { label: string; value: string }[]
  }
  about: { index: string; title: string; kicker: string; lede: string; panels: Panel[]; note: string }
  skills: {
    index: string
    title: string
    kicker: string
    lede: string
    groups: SkillGroup[]
    explainer: {
      title: string
      caption: string
      steps: { title: string; body: string }[]
      note: string
      where: string
      usedFor: string
    }
  }
  projects: {
    index: string
    title: string
    kicker: string
    lede: string
    indexTitle: string
    indexNote: string
    cases: Record<string, CaseStudy>
  }
  experience: {
    index: string
    title: string
    kicker: string
    lede: string
    lead: { org: string; place: string; dept: string; role: string; summary: string }
    groups: { title: string; body: string }[]
    note: string
  }
  education: {
    index: string
    title: string
    kicker: string
    lede: string
    folders: { name: string; inst: string; focus: string; note: string }[]
    record: { title: string; body: string; points: string[]; note: string }
  }
  contact: {
    index: string
    title: string
    kicker: string
    lede: string
    invite: string
    phoneLabel: string
    emailLabel: string
    copy: string
    copied: string
    formTitle: string
    formNote: string
    name: string
    namePh: string
    email: string
    emailPh: string
    message: string
    messagePh: string
    send: string
    required: string
    invalidEmail: string
    formReady: string
    formFallback: string
    direct: string
  }
  footer: { note: string; built: string; rights: string }
}
