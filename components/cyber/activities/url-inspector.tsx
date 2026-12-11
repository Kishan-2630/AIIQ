'use client'

import { useState } from 'react'
import { ArrowRight, RotateCcw, Link2, Check, X, CheckCircle2, XCircle } from 'lucide-react'
import type { UrlRound } from '@/lib/cyber/types'
import { cn } from '@/lib/utils'
import { SpeakButton } from '@/components/accessibility/speak-button'

/**
 * Spell the domain letter by letter so a listener can catch a swapped or
 * extra character (paypa1.com, arnazon.co.uk) — the whole point of the game.
 */
function spokenUrl(url: string) {
  let host = url
  let rest = ''
  try {
    const u = new URL(url)
    host = u.hostname
    rest = u.pathname !== '/' ? `, then ${u.pathname.replace(/\//g, ' slash ')}` : ''
  } catch { /* not a parseable URL — spell all of it */ }
  const spelled = host.split('').map((c) => (c === '.' ? 'dot' : c === '-' ? 'dash' : c)).join(' ')
  return `web address, domain spelled: ${spelled}${rest}`
}

export function UrlInspector({
  rounds, onComplete,
}: {
  rounds: UrlRound[]
  onComplete: (scorePercent: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)

  const round = rounds[index]
  const answered = picked !== null

  function pick(i: number) {
    if (answered) return
    setPicked(i)
    if (i === round.correctIndex) setCorrect((c) => c + 1)
  }

  function next() {
    if (index + 1 >= rounds.length) {
      setFinished(true)
      onComplete(Math.round((correct / rounds.length) * 100))
      return
    }
    setIndex((i) => i + 1)
    setPicked(null)
  }

  function restart() {
    setIndex(0); setPicked(null); setCorrect(0); setFinished(false)
  }

  if (finished) {
    return (
      <div className="surface-card p-8 text-center">
        <p className="label-eyebrow mb-2">Inspection complete</p>
        <p className="text-4xl font-black text-ink mb-1">{correct}/{rounds.length}</p>
        <p className="text-sm text-ink-muted mb-5">
          Remember: find the first single &quot;/&quot; and read the domain from right to left.
        </p>
        <button onClick={restart} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-line-warm hover:border-gold-300">
          <RotateCcw className="h-4 w-4" /> Play again
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
        <span>Round {index + 1} of {rounds.length}</span>
        <span>{correct} correct</span>
      </div>

      <div className="surface-card p-5 sm:p-6 mb-4">
        <div className="flex items-start justify-between gap-3 mb-1">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">Looking for</p>
          <SpeakButton
            label="Read round"
            text={[
              `Looking for ${round.brand}.`,
              round.prompt,
              ...round.options.map((o, i) => `Option ${i + 1}: ${o.startsWith('http') ? spokenUrl(o) : o}.`),
            ].join(' ')}
          />
        </div>
        <p className="text-sm font-semibold text-gold-700 mb-3">{round.brand}</p>
        <p className="text-lg font-bold text-ink">{round.prompt}</p>
      </div>

      <div className="space-y-2.5">
        {round.options.map((opt, i) => {
          const isAnswer = i === round.correctIndex
          const isPicked = picked === i
          const looksLikeUrl = opt.startsWith('http')
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={answered}
              className={cn(
                'w-full flex items-center gap-3 text-left px-4 py-3.5 rounded-xl border text-sm transition-colors',
                looksLikeUrl ? 'font-mono break-all' : 'font-semibold',
                !answered && 'bg-white border-line-warm hover:border-gold-300',
                answered && isAnswer && 'bg-success-tint border-success text-success border-2',
                answered && isPicked && !isAnswer && 'bg-danger-tint border-danger text-danger border-2 border-dashed',
                answered && !isPicked && !isAnswer && 'bg-white border-line-warm opacity-50'
              )}
            >
              {looksLikeUrl && <Link2 className="h-4 w-4 flex-shrink-0 opacity-60" aria-hidden />}
              <span className="flex-1">{opt}</span>
              {answered && isAnswer && (
                <span className="flex items-center gap-1 text-xs font-sans font-bold flex-shrink-0"><Check className="h-3.5 w-3.5" aria-hidden /> Correct</span>
              )}
              {answered && isPicked && !isAnswer && (
                <span className="flex items-center gap-1 text-xs font-sans font-bold flex-shrink-0"><X className="h-3.5 w-3.5" aria-hidden /> Wrong</span>
              )}
            </button>
          )
        })}
      </div>

      {answered && (
        <div role="status" className="mt-4 rounded-xl border border-line-warm bg-white p-4">
          <div className="flex items-start justify-between gap-3 mb-1">
            <p className={cn('flex items-center gap-1.5 text-sm font-bold', picked === round.correctIndex ? 'text-success' : 'text-danger')}>
              {picked === round.correctIndex ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
              {picked === round.correctIndex ? 'Correct' : 'Wrong'}
            </p>
            <SpeakButton showLabel={false} label="Read explanation" text={round.explanation} />
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">{round.explanation}</p>
          <div className="flex justify-end mt-3">
            <button onClick={next} className="btn-grad inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold">
              {index + 1 >= rounds.length ? 'See result' : 'Next round'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
