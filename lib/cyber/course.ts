import type { CyberLevel, CyberModule } from './types'
import { module1 } from './modules/m1-cyber-security-and-you'
import { module2 } from './modules/m2-passwords'
import { module3 } from './modules/m3-fake-websites'
import { module4 } from './modules/m4-privacy'

export const COURSE = {
  title: 'Cyber Security Awareness',
  description: 'A step-by-step course on staying safe online as a student: passwords, fake links, phishing, scams and more. Each module has a short lesson, flashcards, a hands-on activity and a quiz.',
}

export const LEVELS: CyberLevel[] = [
  { number: 1, title: 'Foundations', subtitle: 'Everyday safety', available: true },
  { number: 2, title: 'Recognising threats', subtitle: 'Spot the attack', available: false },
  { number: 3, title: 'Protecting and responding', subtitle: 'Take control', available: false },
]

/** Ordered list: each module unlocks when the previous one's quiz is passed. */
export const MODULES: CyberModule[] = [module1, module2, module3, module4]

export function getModule(slug: string): CyberModule | undefined {
  return MODULES.find((m) => m.slug === slug)
}

export function previousModule(slug: string): CyberModule | undefined {
  const i = MODULES.findIndex((m) => m.slug === slug)
  return i > 0 ? MODULES[i - 1] : undefined
}
