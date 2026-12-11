'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, ShieldAlert, CheckCircle2, Circle, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

// zxcvbn runs entirely in the browser. Nothing typed here is stored, logged or sent.
type Zxcvbn = typeof import('zxcvbn')

interface Analysis {
  score: 0 | 1 | 2 | 3 | 4
  crackDisplay: string
  crackSeconds: number
  warning: string
  suggestions: string[]
}

const SCORE_LABEL = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong']
const SCORE_COLOUR = ['bg-danger', 'bg-danger', 'bg-warning', 'bg-success', 'bg-success']
const CENTURY_SECONDS = 100 * 365 * 24 * 3600

const EXAMPLES = ['P@ssw0rd!', 'Summer2025!', 'liverpool1', 'kettle orbit pickle', 'velvet canyon toaster lamp']

function isThreeWords(pw: string) {
  const words = pw.trim().split(/[\s\-_.]+/).filter((w) => /^[a-zA-Z]{3,}$/.test(w))
  return words.length >= 3
}

export function PasswordLab({ onComplete }: { onComplete: (scorePercent: number) => void }) {
  const zx = useRef<Zxcvbn | null>(null)
  const [ready, setReady] = useState(false)
  const [value, setValue] = useState('')
  const [show, setShow] = useState(true)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [challenges, setChallenges] = useState({ weak: false, century: false, words: false })
  const [reported, setReported] = useState(false)

  useEffect(() => {
    let alive = true
    import('zxcvbn').then((m) => {
      if (!alive) return
      zx.current = (m as unknown as { default: Zxcvbn }).default ?? (m as unknown as Zxcvbn)
      setReady(true)
    })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!ready || !zx.current || value.length === 0) { setAnalysis(null); return }
    const r = zx.current(value)
    const secs = Number(r.crack_times_seconds.offline_slow_hashing_1e4_per_second)
    const a: Analysis = {
      score: r.score,
      crackDisplay: String(r.crack_times_display.offline_slow_hashing_1e4_per_second),
      crackSeconds: secs,
      warning: r.feedback.warning,
      suggestions: r.feedback.suggestions,
    }
    setAnalysis(a)
    setChallenges((c) => ({
      weak: c.weak || a.score <= 1,
      century: c.century || a.crackSeconds >= CENTURY_SECONDS,
      words: c.words || (isThreeWords(value) && a.score >= 3),
    }))
  }, [value, ready])

  const allDone = challenges.weak && challenges.century && challenges.words
  useEffect(() => {
    if (allDone && !reported) { setReported(true); onComplete(100) }
  }, [allDone, reported, onComplete])

  const list = [
    { key: 'weak', done: challenges.weak, text: 'See how fast a "complex-looking" password falls: try P@ssw0rd!' },
    { key: 'century', done: challenges.century, text: 'Make a password that would take at least a century to crack' },
    { key: 'words', done: challenges.words, text: 'Do it with three or more random words, so it stays memorable' },
  ]

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-5">
      <div className="space-y-4">
        <div className="flex gap-3 rounded-xl border border-warning/30 bg-warning-tint p-4">
          <ShieldAlert className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
          <p className="text-sm text-ink-secondary">
            Never type a password you really use. This lab runs only in your browser: nothing is saved or sent.
          </p>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <label htmlFor="pwlab" className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Try a made-up password
          </label>
          <div className="relative mt-2">
            <input
              id="pwlab"
              type={show ? 'text' : 'password'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              data-lpignore="true"
              placeholder={ready ? 'e.g. kettle orbit pickle' : 'Loading strength checker…'}
              disabled={!ready}
              className="w-full rounded-xl border border-line-warm bg-white px-4 py-3 pr-11 text-base font-mono text-ink outline-none focus:border-gold-300"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setValue(ex)}
                disabled={!ready}
                className="px-2.5 py-1 rounded-lg text-xs font-mono border border-line-warm bg-white hover:border-gold-300 text-ink-secondary"
              >
                {ex}
              </button>
            ))}
          </div>

          {/* Meter */}
          <div className="mt-6">
            <div className="grid grid-cols-5 gap-1.5 mb-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={cn('h-2 rounded-full', analysis && i <= analysis.score ? SCORE_COLOUR[analysis.score] : 'bg-black/[0.06]')}
                />
              ))}
            </div>
            {analysis ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-ink">{SCORE_LABEL[analysis.score]}</span>
                  <span className="text-sm text-ink-secondary">
                    Estimated time to crack: <span className="font-bold text-ink">{analysis.crackDisplay}</span>
                  </span>
                </div>
                {analysis.warning && (
                  <p className="text-sm text-danger">{analysis.warning}</p>
                )}
                {analysis.suggestions.length > 0 && (
                  <ul className="text-sm text-ink-muted list-disc pl-5 space-y-0.5">
                    {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                )}
              </div>
            ) : (
              <p className="text-sm text-ink-faint">Start typing to see the estimate.</p>
            )}
          </div>
        </div>

        <p className="text-xs text-ink-faint leading-relaxed px-1">
          The estimate assumes an attacker has stolen a properly protected password database and can make about
          10,000 guesses per second. Real attackers vary, but the comparison between passwords is what matters.
          Strength checking by the open-source zxcvbn library.
        </p>
      </div>

      {/* Challenges */}
      <aside className="surface-card p-5 h-fit">
        <h3 className="flex items-center gap-2 text-sm font-bold text-ink mb-4">
          <Lock className="h-4 w-4 text-gold-deep" /> Lab challenges
        </h3>
        <ul className="space-y-3">
          {list.map((c) => (
            <li key={c.key} className="flex gap-2.5 text-sm">
              {c.done
                ? <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                : <Circle className="h-4 w-4 text-ink-faint flex-shrink-0 mt-0.5" />}
              <span className={c.done ? 'text-ink-muted line-through' : 'text-ink-secondary'}>{c.text}</span>
            </li>
          ))}
        </ul>
        {allDone && (
          <p className="mt-5 rounded-xl bg-success-tint text-success text-sm font-semibold p-3">
            All challenges complete. Length beats complexity!
          </p>
        )}
      </aside>
    </div>
  )
}
