/**
 * Accessibility (EDI) settings — shared types, defaults and the pre-paint boot
 * script. Settings live in localStorage so they work on every page, including
 * login and signup, before anyone has an account.
 *
 * WCAG 2.2 AA mapping:
 *   textScale     → 1.4.4  Resize Text (up to 200% without loss of content)
 *   colourBlind   → 1.4.1  Use of Color (plus icons + words on every verdict)
 *   highContrast  → 1.4.3  / 1.4.6 Contrast
 *   theme (dark)  → 1.4.3  Contrast (all dark pairs pass AA); helps light sensitivity
 *   dyslexia      → 1.4.12 Text Spacing
 *   timerMode     → 2.2.1  Timing Adjustable
 *   reduceMotion  → 2.3.3  Animation from Interactions
 *   readingGuide  → beyond WCAG (dyslexia, ADHD, visual stress)
 *   read aloud    → beyond WCAG (dyslexia, low vision, non-native speakers)
 */

export type TimerMode = 'standard' | 'extra' | 'double' | 'off'
export type ThemeMode = 'light' | 'dark' | 'system'

export interface AccessibilitySettings {
  /** Root font size in percent. Everything sized in rem scales with it. */
  textScale: number
  theme: ThemeMode
  colourBlind: boolean
  highContrast: boolean
  dyslexia: boolean
  readingGuide: boolean
  reduceMotion: boolean
  timerMode: TimerMode
  /** Read-aloud speed. */
  speechRate: number
  /** Read-aloud volume, 0.25–1 (the browser cannot go above 1). */
  speechVolume: number
}

export const A11Y_STORAGE_KEY = 'aiiq:a11y'

export const DEFAULT_A11Y: AccessibilitySettings = {
  textScale: 100,
  theme: 'light',
  colourBlind: false,
  highContrast: false,
  dyslexia: false,
  readingGuide: false,
  reduceMotion: false,
  timerMode: 'standard',
  speechRate: 1,
  speechVolume: 1,
}

/** Read-aloud volume steps (SpeechSynthesisUtterance.volume). */
export const SPEECH_VOLUMES = [0.25, 0.5, 0.75, 1] as const

export const A11Y_KEYS = Object.keys(DEFAULT_A11Y) as (keyof AccessibilitySettings)[]

export const TEXT_SCALES = [100, 115, 130, 150, 175, 200] as const

/** At or above this scale the desktop sidebar gives way to the bottom nav so nothing overflows. */
export const LARGE_TEXT_THRESHOLD = 150

export const TIMER_MULTIPLIER: Record<TimerMode, number> = {
  standard: 1,
  extra: 1.5,
  double: 2,
  off: Infinity,
}

export const TIMER_LABEL: Record<TimerMode, string> = {
  standard: 'Standard time',
  extra: '+50% time',
  double: 'Double time',
  off: 'No timer',
}

export const SPEECH_RATES = [
  { value: 0.75, label: 'Slow' },
  { value: 1, label: 'Normal' },
  { value: 1.25, label: 'Fast' },
] as const

/**
 * One-tap profiles. Each turns on a bundle of settings; tapping an active
 * profile again turns its settings back to default. Settings stay individually
 * adjustable afterwards — profiles are a shortcut, not a lock.
 */
export interface A11yProfile {
  id: string
  label: string
  desc: string
  settings: Partial<AccessibilitySettings>
}

export const A11Y_PROFILES: A11yProfile[] = [
  {
    id: 'low-vision',
    label: 'Low vision',
    desc: 'Larger text and high contrast',
    settings: { textScale: 150, highContrast: true },
  },
  {
    id: 'dyslexia',
    label: 'Dyslexia',
    desc: 'Clear font, reading guide, extra time',
    settings: { dyslexia: true, readingGuide: true, timerMode: 'extra' },
  },
  {
    id: 'colour-blind',
    label: 'Colour-blind',
    desc: 'Blue and orange instead of green and red',
    settings: { colourBlind: true },
  },
  {
    id: 'calm',
    label: 'Calm & focus',
    desc: 'No motion, no timer, dark theme',
    settings: { reduceMotion: true, timerMode: 'off', theme: 'dark' },
  },
]

export function profileActive(s: AccessibilitySettings, p: A11yProfile) {
  return (Object.keys(p.settings) as (keyof AccessibilitySettings)[]).every((k) => s[k] === p.settings[k])
}

/** How many settings differ from the default — shown as a badge on the floating button. */
export function changedCount(s: AccessibilitySettings) {
  return A11Y_KEYS.filter((k) => s[k] !== DEFAULT_A11Y[k]).length
}

export const LEXEND_HREF = 'https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&display=swap'

export function prefersDark() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
}

export function resolveDark(theme: ThemeMode) {
  return theme === 'dark' || (theme === 'system' && prefersDark())
}

/** Apply settings to <html>. Mirrors the boot script below. */
export function applyA11yToDocument(s: AccessibilitySettings, doc: Document = document) {
  const h = doc.documentElement
  h.style.fontSize = s.textScale === 100 ? '' : `${s.textScale}%`
  h.toggleAttribute('data-a11y-large', s.textScale >= LARGE_TEXT_THRESHOLD)
  h.classList.toggle('a11y-dark', resolveDark(s.theme))
  h.classList.toggle('a11y-colourblind', s.colourBlind)
  h.classList.toggle('a11y-contrast', s.highContrast)
  h.classList.toggle('a11y-dyslexia', s.dyslexia)
  h.classList.toggle('a11y-reduce-motion', s.reduceMotion)
  if (s.dyslexia && !doc.getElementById('a11y-lexend')) {
    const link = doc.createElement('link')
    link.id = 'a11y-lexend'
    link.rel = 'stylesheet'
    link.href = LEXEND_HREF
    doc.head.appendChild(link)
  }
}

/**
 * Runs in <head> before first paint so a student who needs 200% text, dark
 * mode or high contrast never sees a flash of the default page.
 */
export const A11Y_BOOT_SCRIPT = `(function(){try{
var raw=localStorage.getItem(${JSON.stringify(A11Y_STORAGE_KEY)});if(!raw)return;
var s=(JSON.parse(raw)||{}).state;if(!s)return;
var h=document.documentElement;
if(s.textScale&&s.textScale!==100){h.style.fontSize=s.textScale+'%';if(s.textScale>=${LARGE_TEXT_THRESHOLD})h.setAttribute('data-a11y-large','');}
if(s.theme==='dark'||(s.theme==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))h.classList.add('a11y-dark');
if(s.colourBlind)h.classList.add('a11y-colourblind');
if(s.highContrast)h.classList.add('a11y-contrast');
if(s.reduceMotion)h.classList.add('a11y-reduce-motion');
if(s.dyslexia){h.classList.add('a11y-dyslexia');var l=document.createElement('link');l.id='a11y-lexend';l.rel='stylesheet';l.href=${JSON.stringify(LEXEND_HREF)};document.head.appendChild(l);}
}catch(e){}})();`
