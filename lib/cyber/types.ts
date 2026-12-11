// ─── Cyber Security course — shared types ──────────────────────────────────────
// Content lives in code (reviewed, fixed for every participant) rather than in
// user uploads, so every learner receives the same intervention.

export type LessonBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'example'; title: string; text: string }   // real-life student scenario
  | { type: 'tip'; text: string }                       // highlighted advice

export interface LessonSection {
  heading: string
  blocks: LessonBlock[]
}

export interface Flashcard {
  front: string
  back: string
}

// ── Activities (one per module) ────────────────────────────────────────────────

export interface SafeOrUnsafeItem {
  situation: string
  safe: boolean
  explanation: string
}

export interface UrlRound {
  brand: string            // fictional brand the learner is looking for
  prompt: string
  options: string[]        // URLs
  correctIndex: number
  explanation: string
}

export interface ProfilePost {
  id: string
  text: string
  meta?: string            // e.g. "2 days ago · Public"
  risky: boolean
  why: string              // shown after submission
}

export type ModuleActivity =
  | { kind: 'safe-or-unsafe'; title: string; intro: string; items: SafeOrUnsafeItem[] }
  | { kind: 'password-lab'; title: string; intro: string }
  | { kind: 'url-inspector'; title: string; intro: string; rounds: UrlRound[] }
  | { kind: 'oversharing-hunt'; title: string; intro: string; profileName: string; profileBio: string; posts: ProfilePost[] }

// ── Module ─────────────────────────────────────────────────────────────────────

export interface CyberModule {
  slug: string
  number: number
  level: number
  title: string
  summary: string
  minutes: number
  topic: string            // topic tag used for weak-topic analytics
  objectives: string[]
  sections: LessonSection[]
  takeaways: string[]
  flashcards: Flashcard[]
  activity: ModuleActivity
  badge: { name: string; description: string }
  sources: string[]
}

export interface CyberLevel {
  number: number
  title: string
  subtitle: string
  available: boolean
}

// ── Quiz (answers stay on the server) ──────────────────────────────────────────

export interface QuizQuestion {
  id: string
  type: 'mcq' | 'true_false' | 'scenario'
  prompt: string
  scenario?: string
  options: string[]
  correctIndex: number
  explanation: string
}

/** What the browser receives — no correct answer, no explanation. */
export type PublicQuizQuestion = Omit<QuizQuestion, 'correctIndex' | 'explanation'>

export type ModuleStatus = 'locked' | 'available' | 'in_progress' | 'passed'

export interface ModuleProgressView {
  slug: string
  status: ModuleStatus
  lessonDone: boolean
  flashcardsDone: boolean
  activityDone: boolean
  activityScore: number | null
  bestQuizScore: number | null
  quizAttempts: number
  passedAt: string | null
}

export const PASS_MARK = 70

export const POINTS = {
  lesson: 10,
  flashcards: 5,
  activity: 20,
  quizPass: 50,
} as const
